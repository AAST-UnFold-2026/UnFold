'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone, PhoneOff, Video, VideoOff, Mic, MicOff,
  Monitor, MonitorOff, Maximize, Minimize, X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { getSocket } from '@/lib/socket';

interface VideoCallOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  callType: 'audio' | 'video';
  conversationId: string;
  remoteUserId: string;
  remoteUserName: string;
  isIncoming?: boolean;
}

const ICE_SERVERS = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
  ],
};

export default function VideoCallOverlay({
  isOpen, onClose, callType, conversationId, remoteUserId, remoteUserName, isIncoming
}: VideoCallOverlayProps) {
  const [callState, setCallState] = useState<'ringing' | 'connecting' | 'connected' | 'ended'>('ringing');
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(callType === 'audio');
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [hasStarted, setHasStarted] = useState(false); // Prevents double-start in StrictMode

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const screenStreamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const socket = getSocket();

  const formatDuration = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const initLocalMedia = useCallback(async () => {
    if (localStreamRef.current) return localStreamRef.current;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: callType === 'video',
      });
      localStreamRef.current = stream;
      if (localVideoRef.current) localVideoRef.current.srcObject = stream;
      return stream;
    } catch (err) {
      console.error('Failed to get local media:', err);
      return null;
    }
  }, [callType]);

  const endCall = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    localStreamRef.current?.getTracks().forEach(t => t.stop());
    screenStreamRef.current?.getTracks().forEach(t => t.stop());
    if (peerConnectionRef.current) {
      peerConnectionRef.current.close();
      peerConnectionRef.current = null;
    }
    setCallState('ended');
    socket.emit('call_end', { conversationId });
    setTimeout(onClose, 1500);
  }, [conversationId, onClose, socket]);

  const createPeerConnection = useCallback(() => {
    if (peerConnectionRef.current) return peerConnectionRef.current;
    
    const pc = new RTCPeerConnection(ICE_SERVERS);

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        socket.emit('webrtc_ice_candidate', {
          to: remoteUserId,
          candidate: event.candidate,
        });
      }
    };

    pc.ontrack = (event) => {
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = event.streams[0];
      }
    };

    pc.onconnectionstatechange = () => {
      if (pc.connectionState === 'connected') {
        setCallState('connected');
        if (!timerRef.current) {
          timerRef.current = setInterval(() => setCallDuration(d => d + 1), 1000);
        }
      }
      if (pc.connectionState === 'disconnected' || pc.connectionState === 'failed') {
        endCall();
      }
    };

    peerConnectionRef.current = pc;
    return pc;
  }, [remoteUserId, socket, endCall]);

  const handleCallAnswered = useCallback(async () => {
    setCallState('connecting');
    const pc = createPeerConnection();
    const stream = await initLocalMedia();
    
    if (stream) {
      const senders = pc.getSenders();
      stream.getTracks().forEach(track => {
        if (!senders.find(s => s.track === track)) {
          pc.addTrack(track, stream);
        }
      });
    }

    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    socket.emit('webrtc_offer', { to: remoteUserId, offer });
  }, [createPeerConnection, initLocalMedia, remoteUserId, socket]);

  const answerCall = useCallback(async () => {
    setCallState('connecting');
    await initLocalMedia(); // Start local camera so user sees themselves while connecting
    socket.emit('call_answer', { conversationId, to: remoteUserId });
  }, [socket, conversationId, remoteUserId, initLocalMedia]);

  const rejectCall = useCallback(() => {
    socket.emit('call_reject', { conversationId, to: remoteUserId });
    endCall();
  }, [socket, conversationId, remoteUserId, endCall]);

  // Initial setup: start outgoing call if initiator
  useEffect(() => {
    if (isOpen && !isIncoming && !hasStarted) {
      setHasStarted(true);
      initLocalMedia(); // Show our camera immediately
      socket.emit('call_initiate', { conversationId, callType });
    }
  }, [isOpen, isIncoming, hasStarted, conversationId, callType, socket, initLocalMedia]);

  // Handle Socket Events
  useEffect(() => {
    const onCallAnswered = () => handleCallAnswered();
    
    const onOffer = async ({ from, offer }: any) => {
      setCallState('connecting');
      const pc = createPeerConnection();
      const stream = await initLocalMedia();
      
      if (stream) {
        const senders = pc.getSenders();
        stream.getTracks().forEach(track => {
          if (!senders.find(s => s.track === track)) {
            pc.addTrack(track, stream);
          }
        });
      }

      await pc.setRemoteDescription(new RTCSessionDescription(offer));
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      socket.emit('webrtc_answer', { to: from, answer });
    };

    const onAnswer = async ({ answer }: any) => {
      if (peerConnectionRef.current) {
        await peerConnectionRef.current.setRemoteDescription(new RTCSessionDescription(answer));
      }
    };

    const onIceCandidate = async ({ candidate }: any) => {
      if (peerConnectionRef.current) {
        try {
          await peerConnectionRef.current.addIceCandidate(new RTCIceCandidate(candidate));
        } catch (err) {
          console.error('ICE candidate error:', err);
        }
      }
    };

    const onCallEnded = () => endCall();
    const onCallRejected = () => endCall();

    socket.on('call_answered', onCallAnswered);
    socket.on('webrtc_offer', onOffer);
    socket.on('webrtc_answer', onAnswer);
    socket.on('webrtc_ice_candidate', onIceCandidate);
    socket.on('call_ended', onCallEnded);
    socket.on('call_rejected', onCallRejected);

    return () => {
      socket.off('call_answered', onCallAnswered);
      socket.off('webrtc_offer', onOffer);
      socket.off('webrtc_answer', onAnswer);
      socket.off('webrtc_ice_candidate', onIceCandidate);
      socket.off('call_ended', onCallEnded);
      socket.off('call_rejected', onCallRejected);
    };
  }, [socket, handleCallAnswered, createPeerConnection, initLocalMedia, endCall]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      localStreamRef.current?.getTracks().forEach(t => t.stop());
      screenStreamRef.current?.getTracks().forEach(t => t.stop());
      if (peerConnectionRef.current) {
        peerConnectionRef.current.close();
      }
    };
  }, []);

  const toggleMute = () => {
    const audioTrack = localStreamRef.current?.getAudioTracks()[0];
    if (audioTrack) {
      audioTrack.enabled = !audioTrack.enabled;
      setIsMuted(!audioTrack.enabled);
    }
  };

  const toggleVideo = () => {
    const videoTrack = localStreamRef.current?.getVideoTracks()[0];
    if (videoTrack) {
      videoTrack.enabled = !videoTrack.enabled;
      setIsVideoOff(!videoTrack.enabled);
    }
  };

  const toggleScreenShare = async () => {
    if (isScreenSharing) {
      screenStreamRef.current?.getTracks().forEach(t => t.stop());
      setIsScreenSharing(false);
      return;
    }
    try {
      const screen = await navigator.mediaDevices.getDisplayMedia({ video: true });
      screenStreamRef.current = screen;
      const sender = peerConnectionRef.current?.getSenders().find(s => s.track?.kind === 'video');
      if (sender) sender.replaceTrack(screen.getVideoTracks()[0]);
      screen.getVideoTracks()[0].onended = () => {
        setIsScreenSharing(false);
        const videoTrack = localStreamRef.current?.getVideoTracks()[0];
        if (videoTrack && sender) sender.replaceTrack(videoTrack);
      };
      setIsScreenSharing(true);
    } catch (err) {
      console.error('Screen share failed:', err);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] bg-[#06030F]/95 backdrop-blur-xl flex flex-col items-center justify-center"
      >
        <div className="relative w-full h-full flex items-center justify-center">
          <video
            ref={remoteVideoRef}
            autoPlay
            playsInline
            className={cn(
              "max-w-full max-h-full object-contain rounded-3xl",
              callState !== 'connected' && "hidden"
            )}
          />

          {callState !== 'connected' && (
            <div className="flex flex-col items-center gap-6">
              <div className="w-28 h-28 rounded-3xl bg-primary/10 flex items-center justify-center border border-primary/20">
                <span className="text-4xl font-black text-primary">{remoteUserName.charAt(0)}</span>
              </div>
              <h2 className="text-2xl font-black text-white">{remoteUserName}</h2>
              <p className="text-sm font-bold text-muted-foreground animate-pulse">
                {callState === 'ringing' 
                  ? (isIncoming ? 'Incoming call...' : 'Calling...') 
                  : callState === 'connecting' 
                    ? 'Connecting securely...' 
                    : 'Call ended'}
              </p>
              
              {callState === 'ringing' && isIncoming ? (
                <div className="flex items-center gap-8 mt-8">
                  <button 
                    onClick={rejectCall}
                    className="w-16 h-16 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-all shadow-lg shadow-red-500/30"
                  >
                    <PhoneOff size={28} />
                  </button>
                  <button 
                    onClick={answerCall}
                    className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/30 animate-bounce"
                  >
                    <Phone size={28} />
                  </button>
                </div>
              ) : (callState === 'ringing' || callState === 'connecting') && (
                <div className="flex items-center gap-1 mt-4">
                  {[0, 1, 2].map(i => (
                    <div key={i} className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: `${i * 0.2}s` }} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Local Video (PiP) - Only show if not ended */}
          {callState !== 'ended' && (
            <div className="absolute bottom-28 right-8 w-48 h-36 rounded-2xl overflow-hidden shadow-2xl border border-white/10 z-50 bg-black/50">
              <video
                ref={localVideoRef}
                autoPlay
                playsInline
                muted
                className={cn("w-full h-full object-cover", isVideoOff && "hidden")}
              />
              {isVideoOff && (
                <div className="w-full h-full bg-muted/20 flex items-center justify-center">
                  <VideoOff size={24} className="text-muted-foreground/40" />
                </div>
              )}
            </div>
          )}

          {callState === 'connected' && (
            <div className="absolute top-8 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 z-50">
              <span className="text-sm font-black text-white font-mono">{formatDuration(callDuration)}</span>
            </div>
          )}
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 px-8 py-4 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 z-50">
          <button
            onClick={toggleMute}
            className={cn(
              "w-14 h-14 rounded-2xl flex items-center justify-center transition-all",
              isMuted ? "bg-red-500/20 text-red-400 border border-red-500/30" : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
            )}
          >
            {isMuted ? <MicOff size={22} /> : <Mic size={22} />}
          </button>

          <button
            onClick={toggleVideo}
            className={cn(
              "w-14 h-14 rounded-2xl flex items-center justify-center transition-all",
              isVideoOff ? "bg-red-500/20 text-red-400 border border-red-500/30" : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
            )}
          >
            {isVideoOff ? <VideoOff size={22} /> : <Video size={22} />}
          </button>

          <button
            onClick={toggleScreenShare}
            className={cn(
              "w-14 h-14 rounded-2xl flex items-center justify-center transition-all",
              isScreenSharing ? "bg-primary/20 text-primary border border-primary/30" : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
            )}
          >
            {isScreenSharing ? <MonitorOff size={22} /> : <Monitor size={22} />}
          </button>

          <div className="w-px h-10 bg-white/10 mx-2" />

          <button
            onClick={endCall}
            className="w-16 h-14 rounded-2xl bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30"
          >
            <PhoneOff size={24} />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

import React, { useState, useEffect } from 'react';
import { X, Play } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-sm flex items-center justify-center">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-8 right-8 z-[10000] bg-gold/20 hover:bg-gold/40 backdrop-blur-sm border border-gold/50 rounded-full p-3 transition-all duration-300 group"
      >
        <X className="w-8 h-8 text-gold group-hover:text-white" />
      </button>

      {/* Video Container - 1920x1080 aspect ratio */}
      <div className="relative w-full max-w-[90vw] max-h-[90vh] aspect-video">
        <div className="w-full h-full bg-black rounded-2xl overflow-hidden shadow-2xl border-4 border-gold/30">
          <iframe
            src="https://www.youtube.com/embed/UFDfl-9b2G8?autoplay=1&mute=1&rel=0&modestbranding=1&showinfo=0&controls=1&loop=1&playlist=UFDfl-9b2G8"
            title="Sergi Constance - Transformación Completa"
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {/* Video Info Overlay */}
        <div className="absolute bottom-6 left-6 bg-black/80 backdrop-blur-sm rounded-xl p-4 border border-gold/30">
          <h3 className="text-xl font-bold text-gold mb-1">Mi Transformación Completa</h3>
          <p className="text-white text-sm">De principiante a IFBB Pro y Actor de Hollywood</p>
          <div className="flex items-center mt-2 space-x-4 text-xs text-gray-300">
            <span>⏱️ 2:47 min</span>
            <span>👁️ 500K+ views</span>
            <span>👍 98% likes</span>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-4 left-4 bg-gold rounded-full p-2">
          <Play className="w-4 h-4 text-black" />
        </div>
      </div>

      {/* Background Glow Effect */}
      <div className="absolute inset-0 bg-gradient-radial from-gold/5 via-transparent to-transparent pointer-events-none"></div>
    </div>
  );
};

export default VideoModal;
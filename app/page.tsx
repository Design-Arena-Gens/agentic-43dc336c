'use client';

import { useState } from 'react';
import { Video, Upload, Settings, Calendar, Zap, FileVideo, Download, Play } from 'lucide-react';

type ShortIdea = {
  id: string;
  title: string;
  script: string;
  hook: string;
  duration: string;
  status: 'draft' | 'scheduled' | 'published';
};

export default function Home() {
  const [activeTab, setActiveTab] = useState<'generate' | 'schedule' | 'library'>('generate');
  const [topic, setTopic] = useState('');
  const [niche, setNiche] = useState('tech');
  const [isGenerating, setIsGenerating] = useState(false);
  const [shorts, setShorts] = useState<ShortIdea[]>([
    {
      id: '1',
      title: '5 AI Tools That Will Blow Your Mind',
      script: 'Hook: Stop wasting time on repetitive tasks...\n\nBody: Here are 5 AI tools that will 10x your productivity:\n1. ChatGPT for content\n2. Midjourney for images\n3. Runway for video\n4. ElevenLabs for voice\n5. Zapier for automation\n\nCall to action: Follow for more AI tips!',
      hook: 'Stop wasting time on repetitive tasks',
      duration: '45s',
      status: 'draft'
    },
    {
      id: '2',
      title: 'This Coding Trick Saves Hours',
      script: 'Hook: Most developers don\'t know this...\n\nBody: Use GitHub Copilot to write boilerplate code 10x faster. Just describe what you want and let AI do the heavy lifting.\n\nCall to action: Comment your favorite coding tool!',
      hook: 'Most developers don\'t know this',
      duration: '30s',
      status: 'scheduled'
    }
  ]);

  const generateShorts = () => {
    setIsGenerating(true);

    setTimeout(() => {
      const newShort: ShortIdea = {
        id: Date.now().toString(),
        title: `${topic} - AI Generated Short`,
        script: `Hook: You won't believe this ${topic} hack...\n\nBody: [Generated script about ${topic} in ${niche} niche]\n\nCall to action: Follow for more ${niche} content!`,
        hook: `You won't believe this ${topic} hack`,
        duration: '40s',
        status: 'draft'
      };
      setShorts([newShort, ...shorts]);
      setIsGenerating(false);
      setTopic('');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Header */}
      <header className="border-b border-gray-800 bg-black/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-red-600 p-2 rounded-lg">
                <Video className="w-6 h-6" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
                Shorts Automation
              </h1>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors">
              <Settings className="w-4 h-4" />
              Settings
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-8 bg-gray-900/50 p-1 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab('generate')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'generate'
                ? 'bg-red-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Generate
            </div>
          </button>
          <button
            onClick={() => setActiveTab('schedule')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'schedule'
                ? 'bg-red-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Schedule
            </div>
          </button>
          <button
            onClick={() => setActiveTab('library')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'library'
                ? 'bg-red-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-2">
              <FileVideo className="w-4 h-4" />
              Library
            </div>
          </button>
        </div>

        {/* Generate Tab */}
        {activeTab === 'generate' && (
          <div className="space-y-6">
            {/* Input Section */}
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                Generate Short Ideas
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Niche
                  </label>
                  <select
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors"
                  >
                    <option value="tech">Tech & AI</option>
                    <option value="business">Business & Entrepreneurship</option>
                    <option value="fitness">Fitness & Health</option>
                    <option value="finance">Finance & Investing</option>
                    <option value="cooking">Cooking & Recipes</option>
                    <option value="motivation">Motivation & Self-Help</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Topic or Keywords
                  </label>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., AI productivity hacks, morning routine, investing tips..."
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
                  />
                </div>

                <button
                  onClick={generateShorts}
                  disabled={!topic || isGenerating}
                  className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5" />
                      Generate Short Ideas
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Generated Shorts */}
            <div className="grid gap-4">
              {shorts.map((short) => (
                <div
                  key={short.id}
                  className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1">{short.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                          <Play className="w-4 h-4" />
                          {short.duration}
                        </span>
                        <span className={`px-2 py-1 rounded ${
                          short.status === 'draft'
                            ? 'bg-gray-800 text-gray-300'
                            : short.status === 'scheduled'
                            ? 'bg-blue-900/50 text-blue-300'
                            : 'bg-green-900/50 text-green-300'
                        }`}>
                          {short.status.charAt(0).toUpperCase() + short.status.slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-800/50 rounded-lg p-4 mb-4">
                    <p className="text-sm text-gray-300 whitespace-pre-line">{short.script}</p>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
                      <Upload className="w-4 h-4" />
                      Upload Video
                    </button>
                    <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Schedule
                    </button>
                    <button className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Schedule Tab */}
        {activeTab === 'schedule' && (
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-500" />
              Upload & Schedule
            </h2>

            <div className="border-2 border-dashed border-gray-700 rounded-xl p-12 text-center hover:border-gray-600 transition-colors cursor-pointer">
              <Upload className="w-16 h-16 mx-auto mb-4 text-gray-600" />
              <h3 className="text-lg font-semibold mb-2">Upload Your Video</h3>
              <p className="text-gray-400 mb-4">Drag and drop or click to browse</p>
              <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition-colors">
                Choose File
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Schedule Date & Time
                </label>
                <input
                  type="datetime-local"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  placeholder="Enter video title..."
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Description
                </label>
                <textarea
                  rows={4}
                  placeholder="Enter video description and hashtags..."
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors resize-none"
                />
              </div>

              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 rounded-lg transition-all">
                Schedule Upload
              </button>
            </div>
          </div>
        )}

        {/* Library Tab */}
        {activeTab === 'library' && (
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <FileVideo className="w-5 h-5 text-purple-500" />
              Video Library
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {shorts.filter(s => s.status !== 'draft').map((short) => (
                <div
                  key={short.id}
                  className="bg-gray-800/50 rounded-lg overflow-hidden hover:bg-gray-800 transition-colors cursor-pointer"
                >
                  <div className="aspect-[9/16] bg-gradient-to-br from-red-900/20 to-purple-900/20 flex items-center justify-center">
                    <Play className="w-16 h-16 text-white/50" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold mb-1 line-clamp-2">{short.title}</h3>
                    <p className="text-sm text-gray-400">{short.duration}</p>
                    <span className={`inline-block mt-2 px-2 py-1 text-xs rounded ${
                      short.status === 'scheduled'
                        ? 'bg-blue-900/50 text-blue-300'
                        : 'bg-green-900/50 text-green-300'
                    }`}>
                      {short.status.charAt(0).toUpperCase() + short.status.slice(1)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="bg-gradient-to-br from-red-900/20 to-red-600/20 border border-red-800/50 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Shorts</p>
                <p className="text-3xl font-bold mt-1">{shorts.length}</p>
              </div>
              <Video className="w-12 h-12 text-red-500 opacity-50" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-900/20 to-blue-600/20 border border-blue-800/50 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Scheduled</p>
                <p className="text-3xl font-bold mt-1">
                  {shorts.filter(s => s.status === 'scheduled').length}
                </p>
              </div>
              <Calendar className="w-12 h-12 text-blue-500 opacity-50" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-900/20 to-green-600/20 border border-green-800/50 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Published</p>
                <p className="text-3xl font-bold mt-1">
                  {shorts.filter(s => s.status === 'published').length}
                </p>
              </div>
              <Zap className="w-12 h-12 text-green-500 opacity-50" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, Filter, Send, Sparkles, MoreHorizontal, Phone, Mail, 
  MapPin, Calendar, CheckCircle2, AlertTriangle, User, FileText, MousePointer, Clock
} from 'lucide-react';
import { COLORS, MOCK_LEADS } from '../constants';
import { Lead, Message, LeadStatus } from '../types';
import { generateResponse, analyzeLead } from '../services/geminiService';

const LeadInbox: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>(MOCK_LEADS);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(MOCK_LEADS[0].id);
  const [inputMessage, setInputMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const selectedLead = leads.find(l => l.id === selectedLeadId);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [selectedLead?.history]);

  const handleSendMessage = () => {
    if (!inputMessage.trim() || !selectedLead) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'agent',
      content: inputMessage,
      timestamp: new Date()
    };

    updateLeadHistory(selectedLead.id, newMessage);
    setInputMessage('');
  };

  const updateLeadHistory = (leadId: string, message: Message) => {
    setLeads(prev => prev.map(lead => {
      if (lead.id === leadId) {
        return { ...lead, history: [...lead.history, message], lastActive: new Date() };
      }
      return lead;
    }));
  };

  const updateLeadData = (leadId: string, data: Partial<Lead>) => {
    setLeads(prev => prev.map(lead => {
      if (lead.id === leadId) {
        return { ...lead, ...data };
      }
      return lead;
    }));
  };

  const handleGenerateAIResponse = async () => {
    if (!selectedLead) return;
    setIsGenerating(true);
    const draft = await generateResponse(selectedLead.history, selectedLead.name, selectedLead.company);
    setInputMessage(draft);
    setIsGenerating(false);
  };

  const handleAnalyzeLead = async () => {
    if (!selectedLead) return;
    setIsAnalyzing(true);
    const analysis = await analyzeLead(selectedLead.history, selectedLead.name, selectedLead.behavioralData);
    
    // Update Lead with new insights
    updateLeadData(selectedLead.id, {
      score: analysis.score,
      notes: `${analysis.summary} Next Action: ${analysis.nextAction}`
    });
    setIsAnalyzing(false);
  };

  return (
    <div className="flex h-screen pt-4 pb-4 pr-4 gap-4 overflow-hidden">
      
      {/* 1. Lead List Panel */}
      <div className="w-1/4 bg-white rounded-xl shadow-sm flex flex-col overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <div className="relative mb-3">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search leads..." 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-lg focus:ring-2 focus:ring-[#9CC599] outline-none text-sm"
            />
          </div>
          <div className="flex justify-between items-center text-xs font-medium text-gray-500">
            <span>Filter by: All</span>
            <Filter className="w-3 h-3 cursor-pointer hover:text-gray-700" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {leads.map(lead => (
            <div 
              key={lead.id}
              onClick={() => setSelectedLeadId(lead.id)}
              className={`p-4 border-b border-gray-50 cursor-pointer transition-colors hover:bg-gray-50 ${selectedLeadId === lead.id ? 'bg-[#F0F7EF]' : ''}`}
            >
              <div className="flex justify-between items-start mb-1">
                <h3 className={`font-semibold text-sm ${selectedLeadId === lead.id ? 'text-[#4A7C59]' : 'text-gray-800'}`}>
                  {lead.name}
                </h3>
                <span className="text-[10px] text-gray-400">
                  {lead.lastActive.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </span>
              </div>
              <p className="text-xs text-gray-500 truncate mb-2">{lead.company}</p>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${
                  lead.score > 80 ? 'bg-green-100 text-green-700 border-green-200' :
                  lead.score > 50 ? 'bg-yellow-100 text-yellow-700 border-yellow-200' :
                  'bg-red-100 text-red-700 border-red-200'
                }`}>
                  Score: {lead.score}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-gray-100 text-gray-600 border border-gray-200">
                  {lead.platform}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Chat Interface */}
      <div className="flex-1 bg-white rounded-xl shadow-sm flex flex-col overflow-hidden">
        {selectedLead ? (
          <>
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-[#C4D7B2] flex items-center justify-center text-[#4A7C59] font-bold">
                  {selectedLead.name.charAt(0)}
                </div>
                <div>
                  <h2 className="font-bold text-gray-800">{selectedLead.name}</h2>
                  <p className="text-xs text-gray-500">{selectedLead.company} • {selectedLead.platform}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={handleAnalyzeLead}
                  disabled={isAnalyzing}
                  className="flex items-center space-x-1 px-3 py-1.5 bg-white border border-[#9CC599] text-[#4A7C59] text-xs font-medium rounded-lg hover:bg-[#F0F7EF] transition-colors disabled:opacity-50"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>{isAnalyzing ? 'Analyzing...' : 'AI Analyze'}</span>
                </button>
                <button className="p-2 hover:bg-gray-200 rounded-lg text-gray-500">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F9FAFB]">
              {selectedLead.history.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.sender === 'user' ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`max-w-[70%] p-3 rounded-2xl text-sm ${
                    msg.sender === 'user' 
                      ? 'bg-white border border-gray-200 text-gray-800 rounded-tl-none' 
                      : 'bg-[#4A7C59] text-white rounded-tr-none'
                  }`}>
                    <p>{msg.content}</p>
                    <span className={`text-[10px] block mt-1 ${msg.sender === 'user' ? 'text-gray-400' : 'text-green-200'}`}>
                      {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </span>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-gray-100 bg-white">
              {isGenerating && (
                <div className="text-xs text-[#6B906F] mb-2 flex items-center animate-pulse">
                  <Sparkles className="w-3 h-3 mr-1" /> Generating draft...
                </div>
              )}
              <div className="relative">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Type a message or use AI to draft..."
                  className="w-full p-3 pr-12 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#9CC599] outline-none text-sm resize-none h-24"
                />
                <button 
                  onClick={handleGenerateAIResponse}
                  disabled={isGenerating}
                  className="absolute bottom-3 right-14 p-2 text-[#4A7C59] hover:bg-[#F0F7EF] rounded-lg transition-colors tooltip"
                  title="Auto-draft response"
                >
                  <Sparkles className="w-5 h-5" />
                </button>
                <button 
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                  className="absolute bottom-3 right-3 p-2 bg-[#4A7C59] text-white rounded-lg hover:bg-[#3d664a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400 flex-col">
            <User className="w-16 h-16 mb-4 opacity-20" />
            <p>Select a lead to view conversation</p>
          </div>
        )}
      </div>

      {/* 3. Right Sidebar - Details & CRM */}
      {selectedLead && (
        <div className="w-1/4 bg-white rounded-xl shadow-sm flex flex-col overflow-y-auto">
          <div className="p-6 border-b border-gray-100 bg-[#4A7C59] text-white">
            <h3 className="font-bold text-lg">Lead Qualification</h3>
            <div className="mt-4 flex items-center justify-center relative">
               {/* Simple Score Visual */}
               <div className="w-24 h-24 rounded-full border-4 border-white border-opacity-30 flex items-center justify-center relative">
                 <div className="text-2xl font-bold">{selectedLead.score}</div>
                 <div className="absolute text-[10px] bottom-4 opacity-80">SCORE</div>
               </div>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">CRM Details</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm text-gray-700">
                  <Mail className="w-4 h-4 text-[#9CC599]" />
                  <span className="truncate">{selectedLead.email}</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-700">
                  <Phone className="w-4 h-4 text-[#9CC599]" />
                  <span>{selectedLead.phone}</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-700">
                  <MapPin className="w-4 h-4 text-[#9CC599]" />
                  <span>San Francisco, CA</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-700">
                  <User className="w-4 h-4 text-[#9CC599]" />
                  <span>Assigned: {selectedLead.assignedTo}</span>
                </div>
              </div>
            </div>

            {/* Engagement Signals Section */}
            {selectedLead.behavioralData && (
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Engagement Signals</h4>
                <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                   <div className="bg-gray-50 p-2 rounded border border-gray-100">
                      <div className="flex items-center space-x-1 mb-1 text-gray-500">
                         <MousePointer className="w-3 h-3" />
                         <p className="text-xs">Page Views</p>
                      </div>
                      <p className="font-semibold text-gray-800">{selectedLead.behavioralData.pageViews}</p>
                   </div>
                   <div className="bg-gray-50 p-2 rounded border border-gray-100">
                      <div className="flex items-center space-x-1 mb-1 text-gray-500">
                         <Clock className="w-3 h-3" />
                         <p className="text-xs">Time on Site</p>
                      </div>
                      <p className="font-semibold text-gray-800">{selectedLead.behavioralData.timeOnSite}</p>
                   </div>
                </div>
                {selectedLead.behavioralData.downloads.length > 0 && (
                  <div className="bg-gray-50 p-3 rounded border border-gray-100">
                     <div className="flex items-center space-x-2 mb-2 text-gray-500">
                        <FileText className="w-3 h-3" />
                        <p className="text-xs font-medium">Recent Downloads</p>
                     </div>
                     <ul className="text-xs text-gray-700 space-y-1 ml-1">
                       {selectedLead.behavioralData.downloads.map((d, i) => (
                         <li key={i} className="truncate">• {d}</li>
                       ))}
                     </ul>
                  </div>
                )}
                {selectedLead.behavioralData.pagesVisited.length > 0 && (
                   <div className="mt-2 text-[10px] text-gray-400">
                     Visits: {selectedLead.behavioralData.pagesVisited.slice(0, 3).join(', ')}
                     {selectedLead.behavioralData.pagesVisited.length > 3 && '...'}
                   </div>
                )}
              </div>
            )}

            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">AI Insights</h4>
              <div className="bg-[#E2E2B6] bg-opacity-30 p-4 rounded-lg border border-[#C4D7B2]">
                <p className="text-sm text-gray-700 italic">
                  "{selectedLead.notes || "No analysis generated yet. Click 'AI Analyze' to generate insights."}"
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Status</h4>
              <div className="flex flex-wrap gap-2">
                {Object.values(LeadStatus).map((status) => (
                   <button
                    key={status}
                    onClick={() => updateLeadData(selectedLead.id, { status })}
                    className={`text-[10px] px-3 py-1 rounded-full border transition-colors ${
                      selectedLead.status === status 
                      ? 'bg-[#4A7C59] text-white border-[#4A7C59]' 
                      : 'bg-white text-gray-500 border-gray-200 hover:border-[#9CC599]'
                    }`}
                   >
                     {status}
                   </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <button className="w-full py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Schedule Meeting</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeadInbox;
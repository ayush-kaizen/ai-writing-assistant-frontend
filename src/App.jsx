import { useState } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = import.meta.env.PROD 
  ? 'https://ai-writing-assistant-backend-production.up.railway.app'
  : 'http://localhost:3002';;

function App() {
  const [activeTab, setActiveTab] = useState('grammar');
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [toneAnalysis, setToneAnalysis] = useState(null);
  const [targetStyle, setTargetStyle] = useState('professional');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // New states for advanced features
  const [documentText, setDocumentText] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [emailContext, setEmailContext] = useState('');
  const [emailTone, setEmailTone] = useState('professional');
  const [emailRecipient, setEmailRecipient] = useState('');
  const [emailDraft, setEmailDraft] = useState('');

  const resetOutput = () => {
    setOutputText('');
    setToneAnalysis(null);
    setError(null);
  };

  const checkGrammar = async () => {
    if (!inputText.trim()) {
      setError('Please enter some text');
      return;
    }

    setLoading(true);
    resetOutput();

    try {
      const response = await axios.post(`${API_URL}/api/check-grammar`, {
        text: inputText
      });
      setOutputText(response.data.corrected);
    } catch (err) {
      setError('Failed to check grammar');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const analyzeTone = async () => {
    if (!inputText.trim()) {
      setError('Please enter some text');
      return;
    }

    setLoading(true);
    resetOutput();

    try {
      const response = await axios.post(`${API_URL}/api/analyze-tone`, {
        text: inputText
      });
      setToneAnalysis(response.data);
    } catch (err) {
      setError('Failed to analyze tone');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const improveText = async () => {
    if (!inputText.trim()) {
      setError('Please enter some text');
      return;
    }

    setLoading(true);
    resetOutput();

    try {
      const response = await axios.post(`${API_URL}/api/improve-text`, {
        text: inputText
      });
      setOutputText(response.data.improved);
    } catch (err) {
      setError('Failed to improve text');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const transformStyle = async () => {
    if (!inputText.trim()) {
      setError('Please enter some text');
      return;
    }

    setLoading(true);
    resetOutput();

    try {
      const response = await axios.post(`${API_URL}/api/transform-style`, {
        text: inputText,
        targetStyle
      });
      setOutputText(response.data.transformed);
    } catch (err) {
      setError('Failed to transform style');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const analyzeDocument = async () => {
    if (!documentText.trim() || !question.trim()) {
      setError('Please provide both document text and a question');
      return;
    }

    setLoading(true);
    setAnswer('');
    setError(null);

    try {
      const response = await axios.post(`${API_URL}/api/analyze-document`, {
        documentText,
        question
      });
      setAnswer(response.data.answer);
    } catch (err) {
      setError('Failed to analyze document');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const generateMeetingNotes = async () => {
    if (!inputText.trim()) {
      setError('Please enter a meeting transcript');
      return;
    }

    setLoading(true);
    resetOutput();

    try {
      const response = await axios.post(`${API_URL}/api/generate-meeting-notes`, {
        transcript: inputText
      });
      setOutputText(response.data.notes);
    } catch (err) {
      setError('Failed to generate meeting notes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const draftEmail = async () => {
    if (!emailContext.trim()) {
      setError('Please provide email context');
      return;
    }

    setLoading(true);
    setEmailDraft('');
    setError(null);

    try {
      const response = await axios.post(`${API_URL}/api/draft-email`, {
        context: emailContext,
        tone: emailTone,
        recipient: emailRecipient
      });
      setEmailDraft(response.data.draft);
    } catch (err) {
      setError('Failed to draft email');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = () => {
    switch (activeTab) {
      case 'grammar':
        checkGrammar();
        break;
      case 'tone':
        analyzeTone();
        break;
      case 'improve':
        improveText();
        break;
      case 'transform':
        transformStyle();
        break;
      case 'document':
        analyzeDocument();
        break;
      case 'meeting':
        generateMeetingNotes();
        break;
      case 'email':
        draftEmail();
        break;
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text || outputText);
    alert('Copied to clipboard!');
  };

  const getActionButton = () => {
    const buttons = {
      grammar: '✓ Check Grammar',
      tone: '🎭 Analyze Tone',
      improve: '✨ Improve Text',
      transform: '🔄 Transform Style',
      document: '📄 Ask Question',
      meeting: '📝 Generate Notes',
      email: '✉️ Draft Email'
    };
    return loading ? '⏳ Processing...' : buttons[activeTab];
  };

  return (
    <div className="app">
      <h1>🤖 AI Writing Assistant</h1>
      <p className="subtitle">Powered by Claude AI</p>

      {/* Tabs */}
      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'grammar' ? 'active' : ''}`}
          onClick={() => { setActiveTab('grammar'); resetOutput(); }}
        >
          ✓ Grammar
        </button>
        <button 
          className={`tab ${activeTab === 'tone' ? 'active' : ''}`}
          onClick={() => { setActiveTab('tone'); resetOutput(); }}
        >
          🎭 Tone
        </button>
        <button 
          className={`tab ${activeTab === 'improve' ? 'active' : ''}`}
          onClick={() => { setActiveTab('improve'); resetOutput(); }}
        >
          ✨ Improve
        </button>
        <button 
          className={`tab ${activeTab === 'transform' ? 'active' : ''}`}
          onClick={() => { setActiveTab('transform'); resetOutput(); }}
        >
          🔄 Transform
        </button>
        <button 
          className={`tab ${activeTab === 'document' ? 'active' : ''}`}
          onClick={() => { setActiveTab('document'); setAnswer(''); setError(null); }}
        >
          📄 Document
        </button>
        <button 
          className={`tab ${activeTab === 'meeting' ? 'active' : ''}`}
          onClick={() => { setActiveTab('meeting'); resetOutput(); }}
        >
          📝 Meeting
        </button>
        <button 
          className={`tab ${activeTab === 'email' ? 'active' : ''}`}
          onClick={() => { setActiveTab('email'); setEmailDraft(''); setError(null); }}
        >
          ✉️ Email
        </button>
      </div>

      <div className="container">
        {/* Input Section - varies by tab */}
        <div className="section">
          {/* Document Analyzer Input */}
          {activeTab === 'document' && (
            <>
              <h2>Document Text</h2>
              <textarea
                value={documentText}
                onChange={(e) => setDocumentText(e.target.value)}
                placeholder="Paste your document text here (case study, article, report, etc.)..."
                rows="8"
              />
              <h2 style={{ marginTop: '20px' }}>Your Question</h2>
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="What do you want to know about this document?"
                className="question-input"
              />
            </>
          )}

          {/* Email Assistant Input */}
          {activeTab === 'email' && (
            <>
              <h2>Email Context</h2>
              <textarea
                value={emailContext}
                onChange={(e) => setEmailContext(e.target.value)}
                placeholder="Describe what you want to say (e.g., 'Follow up on our meeting about Q3 budget, request next steps')..."
                rows="5"
              />
              <div className="email-options">
                <div className="email-field">
                  <label>Recipient (optional):</label>
                  <input
                    type="text"
                    value={emailRecipient}
                    onChange={(e) => setEmailRecipient(e.target.value)}
                    placeholder="e.g., Sarah from Marketing"
                  />
                </div>
                <div className="email-field">
                  <label>Tone:</label>
                  <select 
                    value={emailTone} 
                    onChange={(e) => setEmailTone(e.target.value)}
                  >
                    <option value="professional">Professional</option>
                    <option value="friendly">Friendly</option>
                    <option value="casual">Casual</option>
                    <option value="formal">Formal</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {/* Standard Text Input (for other tabs) */}
          {activeTab !== 'document' && activeTab !== 'email' && (
            <>
              <h2>Your Text</h2>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={
                  activeTab === 'meeting' 
                    ? "Paste meeting transcript here..." 
                    : "Type or paste your text here..."
                }
                rows="10"
              />
              <div className="word-count">
                {inputText.split(/\s+/).filter(word => word.length > 0).length} words
              </div>

              {/* Style Selector for Transform tab */}
              {activeTab === 'transform' && (
                <div className="style-selector">
                  <label>Target Style:</label>
                  <select 
                    value={targetStyle} 
                    onChange={(e) => setTargetStyle(e.target.value)}
                  >
                    <option value="professional">Professional</option>
                    <option value="casual">Casual</option>
                    <option value="formal">Formal</option>
                    <option value="friendly">Friendly</option>
                    <option value="brief">Brief</option>
                    <option value="detailed">Detailed</option>
                  </select>
                </div>
              )}
            </>
          )}
        </div>

        {/* Action Button */}
        <div className="action-section">
          <button 
            onClick={handleAction} 
            disabled={loading}
            className="check-btn"
          >
            {getActionButton()}
          </button>
        </div>

        {/* Output Section - varies by tab */}
        <div className="section">
          {/* Document Analyzer Output */}
          {activeTab === 'document' && (
            <>
              <h2>Answer</h2>
              {answer ? (
                <div className="document-answer">
                  <p>{answer}</p>
                  <button onClick={() => copyToClipboard(answer)} className="copy-btn">
                    📋 Copy Answer
                  </button>
                </div>
              ) : (
                <div className="placeholder-text">
                  Answer will appear here...
                </div>
              )}
            </>
          )}

          {/* Email Assistant Output */}
          {activeTab === 'email' && (
            <>
              <h2>Email Draft</h2>
              {emailDraft ? (
                <div className="email-draft">
                  <pre>{emailDraft}</pre>
                  <button onClick={() => copyToClipboard(emailDraft)} className="copy-btn">
                    📋 Copy Email
                  </button>
                </div>
              ) : (
                <div className="placeholder-text">
                  Email draft will appear here...
                </div>
              )}
            </>
          )}

          {/* Tone Analysis Output */}
          {activeTab === 'tone' && (
            <>
              <h2>Tone Analysis</h2>
              {toneAnalysis ? (
                <div className="tone-analysis">
                  <div className="tone-item">
                    <strong>Overall Tone:</strong> {toneAnalysis.tone}
                  </div>
                  <div className="tone-item">
                    <strong>Emotion Level:</strong> {toneAnalysis.emotion}
                  </div>
                  <div className="tone-item">
                    <strong>Formality:</strong> {toneAnalysis.formality}
                  </div>
                  {toneAnalysis.characteristics && (
                    <div className="tone-item">
                      <strong>Characteristics:</strong>
                      <ul>
                        {toneAnalysis.characteristics.map((char, i) => (
                          <li key={i}>{char}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <div className="placeholder-text">
                  Tone analysis will appear here...
                </div>
              )}
            </>
          )}

          {/* Standard Text Output (for other tabs) */}
          {activeTab !== 'tone' && activeTab !== 'document' && activeTab !== 'email' && (
            <>
              <h2>Result</h2>
              <textarea
                value={outputText}
                readOnly
                placeholder="Result will appear here..."
                rows="10"
              />
              {outputText && (
                <button onClick={() => copyToClipboard()} className="copy-btn">
                  📋 Copy to Clipboard
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {error && <div className="error">{error}</div>}
    </div>
  );
}

export default App;
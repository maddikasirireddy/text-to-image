import { useState } from 'react';
import { Sparkles, Image as ImageIcon, Loader2 } from 'lucide-react';
import './index.css';
async function query(data) {
  const response = await fetch(
    "https://router.huggingface.co/hf-inference/models/stabilityai/stable-diffusion-xl-base-1.0",
    {
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_HF_TOKEN}`,
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({ inputs: data }),
    }
  );
  const result = await response.blob();
  return result;
}
function App() {

  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [imageUrl, setImageUrl] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setImageUrl(null);

    try {
      // Automatically enhance the prompt for photorealistic results
      const enhancedPrompt = `${prompt}, photorealistic, hyperrealistic, high quality, 8k resolution, highly detailed, realistic lighting, masterpiece, raw photo`;
      const responseBlob = await query(enhancedPrompt);
      setImageUrl(URL.createObjectURL(responseBlob));
    } catch (error) {
      console.error("Error generating image", error);
      alert("An error occurred during image generation. Check the console for details.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>

      <main className="app-container">
        <header>
          <h1>Imagine Anything</h1>
          <p>Transform your ideas into stunning visual art in seconds.</p>
        </header>

        <section className={`image-display ${!imageUrl && !isGenerating ? 'empty' : ''}`}>
          {isGenerating && (
            <div className="loader-container">
              <div className="skeleton-overlay" />
              <Loader2 className="loader" size={48} color="#a78bfa" />
              <div className="pulse-text">Creating your masterpiece...</div>
            </div>
          )}

          {!isGenerating && imageUrl && (
            <img
              src={imageUrl}
              alt={`Generated artwork for: ${prompt}`}
              className="generated-image"
            />
          )}

          {!isGenerating && !imageUrl && (
            <div className="empty-state">
              <ImageIcon className="empty-icon" size={64} />
              <span>Your creation will appear here</span>
            </div>
          )}
        </section>

        <form className="input-wrapper" onSubmit={handleGenerate}>
          <input
            type="text"
            className="prompt-input"
            placeholder="Describe what you want to see... e.g., 'A cyberpunk city'"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={isGenerating}
            autoFocus
          />
          <button
            type="submit"
            className="generate-btn"
            disabled={!prompt.trim() || isGenerating}
          >
            {isGenerating ? (
              <Loader2 className="loader" size={20} />
            ) : (
              <Sparkles size={20} />
            )}
            {isGenerating ? 'Generating...' : 'Generate'}
          </button>
        </form>
      </main>
    </>
  );
}

export default App;

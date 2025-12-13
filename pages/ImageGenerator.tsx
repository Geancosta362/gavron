import React, { useState } from 'react';
import { Sparkles, Download, Loader2 } from 'lucide-react';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';

const ImageGenerator = () => {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const generateImage = async () => {
    if (!prompt.trim()) {
      setError('Por favor, descreva a imagem que deseja gerar');
      return;
    }

    setIsLoading(true);
    setError('');
    setImageUrl('');

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      
      if (!apiKey) {
        throw new Error('Chave de API não configurada');
      }

      // Using Google's Imagen API via Gemini
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-001:predict?key=${apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            instances: [
              {
                prompt: prompt,
              }
            ],
            parameters: {
              sampleCount: 1,
            }
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Erro ao gerar imagem');
      }

      const data = await response.json();
      
      if (data.predictions && data.predictions[0]) {
        setImageUrl(data.predictions[0].bytesBase64Encoded 
          ? `data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`
          : data.predictions[0].mimeType);
      } else {
        throw new Error('Nenhuma imagem foi gerada');
      }
    } catch (err) {
      console.error('Erro:', err);
      setError('Erro ao gerar imagem. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const downloadImage = () => {
    if (!imageUrl) return;
    
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `costa-gavron-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionHeading>Gerador de Imagens IA</SectionHeading>
          <p className="text-zinc-600 text-lg mt-4 max-w-2xl mx-auto">
            Transforme suas ideias em imagens incríveis usando inteligência artificial.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="mb-6">
            <label htmlFor="prompt" className="block text-zinc-700 font-semibold mb-3">
              Descreva a imagem que você quer criar:
            </label>
            <textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ex: Um pôr do sol dourado sobre montanhas nevadas, estilo fotorrealista..."
              className="w-full h-32 p-4 border-2 border-zinc-200 rounded-xl focus:border-[#C9A962] focus:outline-none resize-none text-zinc-700"
              disabled={isLoading}
            />
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              {error}
            </div>
          )}

          <Button
            onClick={generateImage}
            disabled={isLoading}
            className="w-full sm:w-auto flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Gerando...
              </>
            ) : (
              <>
                <Sparkles size={20} />
                Gerar Imagem
              </>
            )}
          </Button>
        </div>

        {imageUrl && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mb-6">
              <img
                src={imageUrl}
                alt="Imagem gerada"
                className="w-full rounded-xl shadow-lg"
              />
            </div>
            <Button
              onClick={downloadImage}
              className="w-full sm:w-auto flex items-center justify-center gap-2"
            >
              <Download size={20} />
              Baixar Imagem
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageGenerator;
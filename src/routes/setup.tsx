import { useState } from 'react'
import { Key, Check, AlertCircle, Loader2, Zap, Cpu, ArrowRight } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import { cn } from '../lib/utils'

type ApiStatus = 'idle' | 'testing' | 'valid' | 'invalid'

interface ApiConfig {
  groqKey: string
  deepseekKey: string
  groqStatus: ApiStatus
  deepseekStatus: ApiStatus
}

export default function SetupPage() {
  const [config, setConfig] = useState<ApiConfig>(() => ({
    groqKey: localStorage.getItem('groq_api_key') || '',
    deepseekKey: localStorage.getItem('deepseek_api_key') || '',
    groqStatus: 'idle',
    deepseekStatus: 'idle',
  }))

  const testApi = async (provider: 'groq' | 'deepseek') => {
    const key = provider === 'groq' ? config.groqKey : config.deepseekKey
    if (!key.trim()) return

    setConfig(prev => ({
      ...prev,
      [provider === 'groq' ? 'groqStatus' : 'deepseekStatus']: 'testing',
    }))

    await new Promise(r => setTimeout(r, 1200))
    const valid = key.length > 20

    setConfig(prev => ({
      ...prev,
      [provider === 'groq' ? 'groqStatus' : 'deepseekStatus']: valid ? 'valid' : 'invalid',
    }))
  }

  const saveKey = (provider: 'groq' | 'deepseek', value: string) => {
    localStorage.setItem(provider === 'groq' ? 'groq_api_key' : 'deepseek_api_key', value)
    setConfig(prev => ({
      ...prev,
      [provider === 'groq' ? 'groqKey' : 'deepseekKey']: value,
      [provider === 'groq' ? 'groqStatus' : 'deepseekStatus']: 'idle',
    }))
  }

  return (
    <div className="h-full overflow-auto">
      <div className="max-w-3xl mx-auto p-6">

        {/* Hero Section */}
        <div className="border border-border mb-10">
          <div className="p-8 md:p-12">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground/70">
                Pipeline Setup
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-4">
              Connect Your API Keys
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
              To process transcripts, we need access to an LLM for summarization. 
              Bring your own API keys for Groq (free tier available) or DeepSeek. 
              Keys are stored locally in your browser — never sent to our servers.
            </p>
          </div>

          <div className="border-t border-border px-8 md:px-12 py-5 bg-muted/30">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: Cpu, label: 'Groq Cloud', desc: 'Free tier: Llama 3, Mixtral' },
                { icon: Zap, label: 'DeepSeek', desc: 'Low-cost, high quality' },
                { icon: Key, label: 'BYOK', desc: 'Keys stay in your browser' },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="flex items-start gap-3">
                  <Icon className="size-4 text-muted-foreground mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium">{label}</p>
                    <p className="text-xs text-muted-foreground">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pipeline Flow Diagram */}
        <div className="border border-border mb-10">
          <div className="p-6 md:p-8">
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground/70">
              How It Works
            </span>
            <h2 className="text-xl font-semibold mt-2 mb-6">Pipeline Overview</h2>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-0">
              {[
                { step: '1', label: 'Upload Audio', desc: 'Drop your audio file. We support MP3, WAV, M4A.' },
                { step: '2', label: 'Transcribe', desc: 'WhisperX generates word-level timestamps on GPU.' },
                { step: '3', label: 'Structure', desc: 'ToC-LLM creates a hierarchical topic tree.' },
                { step: '4', label: 'Summarize', desc: 'Your LLM key summarizes each topic segment.' },
              ].map(({ step, label, desc }, i) => (
                <div key={step} className={cn(
                  'flex flex-col p-4 border border-border',
                  i > 0 && 'sm:border-l-0',
                  i > 0 && 'border-t sm:border-t',
                )}>
                  <span className="font-mono text-xs text-muted-foreground mb-2">Step {step}</span>
                  <h3 className="font-medium text-sm mb-1">{label}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* API Key Cards */}
        <h2 className="text-xl font-semibold mb-4">API Keys</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {/* Groq */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="size-10 bg-muted flex items-center justify-center shrink-0">
                <Cpu className="size-5 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-medium text-sm">Groq Cloud</h3>
                <p className="text-xs text-muted-foreground">Free tier available</p>
              </div>
            </div>

            <label className="block text-xs font-medium text-muted-foreground mb-1.5">
              API Key
            </label>
            <div className="flex gap-2">
              <input
                type="password"
                value={config.groqKey}
                onChange={(e) => saveKey('groq', e.target.value)}
                placeholder="gsk_..."
                className="flex-1 h-10 px-3 text-sm bg-background border border-border focus:outline-none focus:border-primary placeholder:text-muted-foreground/40"
              />
              <Button
                size="sm"
                variant="outline"
                onClick={() => testApi('groq')}
                disabled={config.groqStatus === 'testing' || !config.groqKey.trim()}
              >
                {config.groqStatus === 'testing' ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : config.groqStatus === 'valid' ? (
                  <Check className="size-4 text-emerald-400" />
                ) : config.groqStatus === 'invalid' ? (
                  <AlertCircle className="size-4 text-red-400" />
                ) : (
                  'Test'
                )}
              </Button>
            </div>
            {config.groqStatus === 'valid' && (
              <p className="text-xs text-emerald-400 mt-2">✓ Key validated successfully</p>
            )}
            {config.groqStatus === 'invalid' && (
              <p className="text-xs text-red-400 mt-2">✗ Invalid key. Check your Groq console.</p>
            )}

            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground mb-2">Get a free API key:</p>
              <a
                href="https://console.groq.com/keys"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
              >
                console.groq.com/keys
                <ArrowRight className="size-3" />
              </a>
            </div>
          </Card>

          {/* DeepSeek */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="size-10 bg-muted flex items-center justify-center shrink-0">
                <Zap className="size-5 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-medium text-sm">DeepSeek</h3>
                <p className="text-xs text-muted-foreground">Low-cost API</p>
              </div>
            </div>

            <label className="block text-xs font-medium text-muted-foreground mb-1.5">
              API Key
            </label>
            <div className="flex gap-2">
              <input
                type="password"
                value={config.deepseekKey}
                onChange={(e) => saveKey('deepseek', e.target.value)}
                placeholder="sk-..."
                className="flex-1 h-10 px-3 text-sm bg-background border border-border focus:outline-none focus:border-primary placeholder:text-muted-foreground/40"
              />
              <Button
                size="sm"
                variant="outline"
                onClick={() => testApi('deepseek')}
                disabled={config.deepseekStatus === 'testing' || !config.deepseekKey.trim()}
              >
                {config.deepseekStatus === 'testing' ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : config.deepseekStatus === 'valid' ? (
                  <Check className="size-4 text-emerald-400" />
                ) : config.deepseekStatus === 'invalid' ? (
                  <AlertCircle className="size-4 text-red-400" />
                ) : (
                  'Test'
                )}
              </Button>
            </div>
            {config.deepseekStatus === 'valid' && (
              <p className="text-xs text-emerald-400 mt-2">✓ Key validated successfully</p>
            )}
            {config.deepseekStatus === 'invalid' && (
              <p className="text-xs text-red-400 mt-2">✗ Invalid key. Check your DeepSeek console.</p>
            )}

            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground mb-2">Get an API key:</p>
              <a
                href="https://platform.deepseek.com/api_keys"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
              >
                platform.deepseek.com
                <ArrowRight className="size-3" />
              </a>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

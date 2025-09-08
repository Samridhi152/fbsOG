'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { getAIHint } from '@/app/actions';
import { Wand2, Bot, Lightbulb } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

type AiAssistantProps = {
  problemDescription: string;
};

type AIResult = {
  explanation: string;
  hint?: string;
};

export default function AiAssistant({ problemDescription }: AiAssistantProps) {
  const [userCode, setUserCode] = useState('');
  const [result, setResult] = useState<AIResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);

    const response = await getAIHint({
      problemDescription,
      userCode,
      userInfo: "A student learning data structures and algorithms."
    });

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      setError(response.error || 'An unknown error occurred.');
    }
    setIsLoading(false);
  };

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <div className="flex items-center gap-3">
            <Wand2 className="h-8 w-8 text-primary" />
            <div>
                <CardTitle className="text-2xl">AI Assistant</CardTitle>
                <CardDescription>Stuck? Get a hint or a new explanation.</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            placeholder="Paste your code here (optional)..."
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            className="min-h-[150px] font-code"
          />
          <Button type="submit" className="w-full" disabled={isLoading}>
            <Wand2 className="mr-2 h-4 w-4" />
            {isLoading ? 'Thinking...' : 'Get Hint'}
          </Button>
        </form>

        {isLoading && (
            <div className="mt-6 space-y-4">
                <Skeleton className="h-6 w-1/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-6 w-1/4 mt-4" />
                <Skeleton className="h-4 w-full" />
            </div>
        )}

        {error && (
            <div className="mt-6 text-destructive bg-destructive/10 p-3 rounded-md">
                <p><strong>Error:</strong> {error}</p>
            </div>
        )}
        
        {result && (
          <div className="mt-6 space-y-6">
            <div>
                <h3 className="flex items-center gap-2 text-lg font-semibold text-primary mb-2">
                    <Bot className="h-5 w-5" />
                    Explanation
                </h3>
                <p className="text-muted-foreground">{result.explanation}</p>
            </div>
            {result.hint && (
                <div>
                    <h3 className="flex items-center gap-2 text-lg font-semibold text-accent mb-2">
                        <Lightbulb className="h-5 w-5" />
                        Hint
                    </h3>
                    <p className="text-muted-foreground font-medium">{result.hint}</p>
                </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Play, Upload, CheckCircle, XCircle } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

type CodeEditorProps = {
  problemXP: number;
};

export default function CodeEditor({ problemXP }: CodeEditorProps) {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [output, setOutput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addXp, isAuthenticated } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleRunCode = () => {
    setOutput(`Running ${language} code...\n\n(Simulation) Your code output will appear here.`);
  };

  const handleSubmitCode = () => {
    if (!isAuthenticated) {
      toast({
        title: "Please Sign In",
        description: "You need to be signed in to submit your solution.",
        variant: "destructive",
      });
      return router.push('/signin');
    }

    setIsSubmitting(true);
    setOutput(`Submitting ${language} code for evaluation...`);

    // Simulate judging process
    setTimeout(() => {
      const isCorrect = Math.random() > 0.3; // 70% chance of success

      if (isCorrect) {
        setOutput('Accepted! Congratulations!\n\nYou have been awarded ' + problemXP + ' XP.');
        addXp(problemXP);
        toast({
          title: "Solution Accepted!",
          description: `You've earned ${problemXP} XP. Keep it up!`,
          action: (
            <CheckCircle className="text-green-500" />
          ),
        });
        setTimeout(() => router.push('/arena'), 2000);
      } else {
        setOutput('Wrong Answer. Please try again.\n\nHint: Check for edge cases.');
        toast({
          title: "Wrong Answer",
          description: "Don't give up! Review your logic and try again.",
          variant: "destructive",
           action: (
            <XCircle className="text-white" />
          ),
        });
      }
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      <div className="flex items-center justify-between">
        <Select value={language} onValueChange={setLanguage}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="javascript">JavaScript</SelectItem>
            <SelectItem value="python">Python</SelectItem>
            <SelectItem value="java">Java</SelectItem>
            <SelectItem value="cpp">C++</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Textarea
        placeholder="Write your code here..."
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="flex-grow font-code bg-card border-border/50 text-base"
      />

      <Card>
        <CardHeader>
          <CardTitle>Console</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="bg-muted/50 p-4 rounded-md text-sm whitespace-pre-wrap min-h-[50px]">
            {output || 'Run your code to see the output here.'}
          </pre>
        </CardContent>
      </Card>
      
      <div className="flex justify-end gap-4">
        <Button variant="secondary" onClick={handleRunCode} disabled={isSubmitting}>
          <Play className="mr-2 h-4 w-4" />
          Run
        </Button>
        <Button onClick={handleSubmitCode} disabled={isSubmitting}>
          {isSubmitting ? (
            'Submitting...'
          ) : (
            <>
              <Upload className="mr-2 h-4 w-4" />
              Submit
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

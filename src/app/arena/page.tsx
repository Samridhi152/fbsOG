
'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Search, Flame } from 'lucide-react';
import { problems } from '@/lib/problems';
import { useAuth, getLevelName } from '@/context/auth-context';
import { useState } from 'react';

const difficultyColors = {
  Easy: 'bg-green-500/20 text-green-400 border-green-500/30',
  Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Hard: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const allTags = [...new Set(problems.flatMap(p => p.tags))];

export default function ArenaPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedTag, setSelectedTag] = useState('all');
  const { user } = useAuth();

  const filteredProblems = useMemo(() => {
    return problems.filter(problem => {
      const matchesSearch = problem.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDifficulty = selectedDifficulty === 'all' || problem.difficulty === selectedDifficulty;
      const matchesTag = selectedTag === 'all' || problem.tags.includes(selectedTag);
      return matchesSearch && matchesDifficulty && matchesTag;
    });
  }, [searchTerm, selectedDifficulty, selectedTag]);

  const xpPercentage = useMemo(() => {
    if (!user) return 0;
    return (user.xp / 1000) * 100;
  }, [user]);

  return (
    <div className="space-y-8">
      {user && (
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader>
            <div className="flex justify-between items-center mb-2">
              <CardTitle className="text-xl font-semibold text-primary">Your Progress</CardTitle>
              <span className="font-mono text-accent-foreground">Level {user.level}: {getLevelName(user.level)}</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm">XP {user.xp}/1000</span>
              <Progress value={xpPercentage} className="w-full h-3 bg-primary/20" />
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder="Search problems..." 
            className="pl-10" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-4">
          <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Difficulties</SelectItem>
              <SelectItem value="Easy">Easy</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="Hard">Hard</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedTag} onValueChange={setSelectedTag}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Tags" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Tags</SelectItem>
              {allTags.map(tag => (
                <SelectItem key={tag} value={tag}>{tag}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProblems.map(problem => (
          <Link href={`/arena/${problem.id}`} key={problem.id} className="block hover:-translate-y-1 transition-transform duration-300">
            <Card className={`h-full flex flex-col transition-all duration-300 bg-card/50 backdrop-blur-sm border-border/50 ${problem.isLive ? 'border-primary shadow-lg shadow-primary/20' : 'hover:border-primary'}`}>
              <CardHeader>
                {problem.isLive && (
                  <div className="flex items-center gap-2 text-primary mb-2 font-semibold">
                    <Flame className="h-5 w-5 animate-pulse" />
                    <span>Live Challenge</span>
                  </div>
                )}
                <CardTitle className="text-xl text-foreground">{problem.title}</CardTitle>
                <CardDescription className="flex flex-wrap gap-2 pt-2">
                  {problem.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow" />
              <CardFooter className="flex justify-between items-center text-sm">
                <Badge className={difficultyColors[problem.difficulty as keyof typeof difficultyColors]}>
                  {problem.difficulty}
                </Badge>
                <span className="font-mono text-primary font-bold">{problem.xp} XP</span>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Flame, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

const contests = [
  { id: 'weekly-291', name: 'Weekly Contest 291', date: '2024-07-21', participants: 1254 },
  { id: 'biweekly-83', name: 'Biweekly Contest 83', date: '2024-07-14', participants: 987 },
  { id: 'monthly-may', name: 'May Monthly Challenge', date: '2024-05-31', participants: 2341 },
  { id: 'rookie-rumble', name: 'Rookie Rumble #12', date: '2024-07-18', participants: 450 },
];

const leaderboardData = {
  'weekly-291': [
    { rank: 1, avatar: 'https://i.pravatar.cc/150?u=user1', handle: 'PixelPioneer', xp: 9850, level: 25, streak: 15, elo: 2450 },
    { rank: 2, avatar: 'https://i.pravatar.cc/150?u=user2', handle: 'LogicLord', xp: 9500, level: 24, streak: 10, elo: 2400 },
    { rank: 3, avatar: 'https://i.pravatar.cc/150?u=user3', handle: 'CodeGenius', xp: 9200, level: 24, streak: 12, elo: 2350 },
  ],
  'biweekly-83': [
    { rank: 1, avatar: 'https://i.pravatar.cc/150?u=user4', handle: 'SyntaxSorcerer', xp: 8900, level: 23, streak: 5, elo: 2300 },
    { rank: 2, avatar: 'https://i.pravatar.cc/150?u=user5', handle: 'BitBender', xp: 8500, level: 22, streak: 8, elo: 2250 },
  ],
  'monthly-may': [
     { rank: 1, avatar: 'https://i.pravatar.cc/150?u=user1', handle: 'PixelPioneer', xp: 9850, level: 25, streak: 15, elo: 2450 },
     { rank: 2, avatar: 'https://i.pravatar.cc/150?u=user6', handle: 'DataDuchess', xp: 8200, level: 22, streak: 0, elo: 2200 },
     { rank: 3, avatar: 'https://i.pravatar.cc/150?u=user7', handle: 'ScriptSavvy', xp: 7900, level: 21, streak: 3, elo: 2150 },
  ],
  'rookie-rumble': [
    { rank: 1, avatar: 'https://i.pravatar.cc/150?u=user5', handle: 'BitBender', xp: 8500, level: 22, streak: 8, elo: 2250 },
  ],
};

type Contest = typeof contests[0];

export default function ContestsPage() {
  const [selectedContest, setSelectedContest] = useState<Contest | null>(null);

  const handleContestSelect = (contest: Contest) => {
    setSelectedContest(contest);
  };

  const handleBack = () => {
    setSelectedContest(null);
  };

  if (selectedContest) {
    const data = leaderboardData[selectedContest.id as keyof typeof leaderboardData] || [];
    return (
      <div className="space-y-8">
        <header className="relative text-center">
            <Button variant="ghost" size="icon" className="absolute left-0 top-1/2 -translate-y-1/2" onClick={handleBack}>
                <ArrowLeft />
            </Button>
          <h1 className="text-4xl font-bold text-primary tracking-wider">{selectedContest.name}</h1>
          <p className="text-muted-foreground mt-2">Leaderboard</p>
        </header>
        <div className="border rounded-lg bg-card/50 backdrop-blur-sm border-border/50">
          <Table>
            <TableHeader>
              <TableRow className="border-border/50">
                <TableHead className="w-16 text-center">Rank</TableHead>
                <TableHead>Handle</TableHead>
                <TableHead className="text-right">XP</TableHead>
                <TableHead className="text-center">Level</TableHead>
                <TableHead className="text-right">ELO</TableHead>
                <TableHead className="text-center">Streak</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((user, index) => (
                <TableRow key={user.handle} className={cn(
                  "border-border/50",
                  index < 3 && 'bg-primary/5 hover:bg-primary/10'
                )}>
                  <TableCell className="text-center font-bold text-xl">
                    {index < 3 ? <Trophy className={cn(
                      "mx-auto h-6 w-6",
                      index === 0 && "text-yellow-400",
                      index === 1 && "text-gray-400",
                      index === 2 && "text-orange-400",
                      )} /> : user.rank}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.handle.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{user.handle}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-mono">{user.xp}</TableCell>
                  <TableCell className="text-center font-mono">{user.level}</TableCell>
                  <TableCell className="text-right font-mono text-primary">{user.elo}</TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-1">
                      <span className="font-mono">{user.streak}</span>
                      {user.streak > 5 && <Flame className="h-5 w-5 text-orange-500 animate-pulse" />}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="text-4xl font-bold text-primary tracking-wider">Contests</h1>
        <p className="text-muted-foreground mt-2">Join a contest and climb the ranks.</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {contests.map(contest => (
          <Card key={contest.id} className="hover:border-primary transition-colors cursor-pointer" onClick={() => handleContestSelect(contest)}>
            <CardHeader>
              <CardTitle>{contest.name}</CardTitle>
              <CardDescription>{contest.date}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{contest.participants.toLocaleString()} participants</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

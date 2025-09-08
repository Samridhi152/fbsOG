'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Swords, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { problems } from "@/lib/problems";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const publicBattles = [
  { opponent: 'CyberNinja', rating: 1850, status: 'Open' },
  { opponent: 'CodeWizard', rating: 2100, status: 'Open' },
  { opponent: 'AlgoQueen', rating: 1950, status: 'In Progress' },
];

export default function BattlesPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [friendUsername, setFriendUsername] = useState('');
  const [isChallengeDialogOpen, setChallengeDialogOpen] = useState(false);

  const handleJoinBattle = () => {
    const randomProblem = problems[Math.floor(Math.random() * problems.length)];
    router.push(`/arena/${randomProblem.id}`);
  };

  const handleSendChallenge = () => {
    if (!friendUsername.trim()) {
        toast({
            title: "Username Required",
            description: "Please enter a username to send a challenge.",
            variant: "destructive",
        });
        return;
    }
    
    toast({
      title: "Challenge Sent!",
      description: `Your challenge has been sent to ${friendUsername}.`,
    });
    setFriendUsername('');
    setChallengeDialogOpen(false);
  };

  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="text-4xl font-bold text-primary tracking-wider">Battle Arena</h1>
        <p className="text-muted-foreground mt-2">Challenge others and prove your skills in real-time coding duels.</p>
      </header>
      
      <Tabs defaultValue="public" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
          <TabsTrigger value="public">Join Public Battle</TabsTrigger>
          <TabsTrigger value="private">Create Private Lobby</TabsTrigger>
        </TabsList>
        <TabsContent value="public" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publicBattles.map((battle, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary transition-colors">
                <CardHeader className="flex flex-row items-center gap-4">
                  <Avatar>
                    <AvatarImage src={`https://i.pravatar.cc/150?u=${battle.opponent}`} alt={battle.opponent} />
                    <AvatarFallback>{battle.opponent.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle>{battle.opponent}</CardTitle>
                    <CardDescription>ELO: {battle.rating}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="flex justify-between items-center">
                  <span className={`text-sm font-semibold ${battle.status === 'Open' ? 'text-green-400' : 'text-yellow-400'}`}>
                    {battle.status}
                  </span>
                  <Button 
                    disabled={battle.status !== 'Open'}
                    onClick={handleJoinBattle}
                  >
                    <Swords className="mr-2 h-4 w-4" />
                    Join Battle
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="private" className="mt-6">
          <Card className="max-w-md mx-auto bg-card/50 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle>Private Lobby</CardTitle>
              <CardDescription>Create a lobby and challenge your friends to a coding duel.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <Dialog open={isChallengeDialogOpen} onOpenChange={setChallengeDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full">
                    <UserPlus className="mr-2 h-4 w-4" />
                    Challenge a Friend
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Challenge a Friend</DialogTitle>
                    <DialogDescription>
                      Enter your friend's username to send a battle invite.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="username" className="text-right">
                        Username
                      </Label>
                      <Input 
                        id="username" 
                        placeholder="CyberNinja" 
                        className="col-span-3" 
                        value={friendUsername}
                        onChange={(e) => setFriendUsername(e.target.value)}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="button" onClick={handleSendChallenge}>Send Challenge</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              <Button variant="outline" className="w-full">Generate Lobby Link</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

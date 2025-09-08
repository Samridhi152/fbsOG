import CodeEditor from "@/components/arena/code-editor";
import { problemDetails, problems } from "@/lib/problems";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

type ProblemPageProps = {
    params: { problemId: string };
};

const difficultyColors = {
  Easy: 'bg-green-500/20 text-green-400 border-green-500/30',
  Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Hard: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export default function ProblemPage({ params }: ProblemPageProps) {
    const { problemId } = params;
    const problem = problems.find(p => p.id === problemId);
    const details = problemDetails[problemId as keyof typeof problemDetails];

    if (!problem || !details) {
        return <div className="text-center">Problem not found.</div>;
    }

    return (
        <div className="grid lg:grid-cols-2 gap-6 h-[calc(100vh-8rem)]">
            <Card className="flex flex-col">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <CardTitle className="text-2xl text-primary">{details.title}</CardTitle>
                        <Badge className={difficultyColors[problem.difficulty as keyof typeof difficultyColors]}>
                          {problem.difficulty}
                        </Badge>
                    </div>
                </CardHeader>
                <ScrollArea className="flex-grow">
                    <CardContent>
                        <div 
                            className="prose prose-invert max-w-none" 
                            dangerouslySetInnerHTML={{ __html: details.description }}
                        />
                    </CardContent>
                </ScrollArea>
            </Card>
            
            <div className="flex flex-col gap-4">
                <CodeEditor problemXP={problem.xp} />
            </div>
        </div>
    );
}

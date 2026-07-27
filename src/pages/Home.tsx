import { Link, useLocation } from "wouter";
import { CATEGORIES } from "@/data/questions";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useExam } from "@/context/ExamContext";
import { Server, Shield, Network, Activity } from "lucide-react";

export default function Home() {
  const [, setLocation] = useLocation();
  const { dispatch } = useExam();

  const handleStartExam = () => {
    dispatch({ type: "START_EXAM" });
    setLocation("/exam");
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-6 md:p-12 flex flex-col items-center justify-center">
      <div className="max-w-4xl w-full space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-4">
            <Server className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
            CCNA Mock Exam
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            80 Questions — Cisco Certification Style. Prepare under real exam conditions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card border border-card-border p-6 rounded-xl flex flex-col items-center text-center space-y-3">
            <Network className="w-8 h-8 text-primary" />
            <h3 className="text-lg font-semibold text-white">Priority 1</h3>
            <p className="text-sm text-muted-foreground">IPv4, IPv6, Subnetting & Numbers</p>
          </div>
          <div className="bg-card border border-card-border p-6 rounded-xl flex flex-col items-center text-center space-y-3">
            <Activity className="w-8 h-8 text-emerald-500" />
            <h3 className="text-lg font-semibold text-white">Priority 2</h3>
            <p className="text-sm text-muted-foreground">VLANs, STP, EtherChannel</p>
          </div>
          <div className="bg-card border border-card-border p-6 rounded-xl flex flex-col items-center text-center space-y-3">
            <Shield className="w-8 h-8 text-amber-500" />
            <h3 className="text-lg font-semibold text-white">Priority 3-4</h3>
            <p className="text-sm text-muted-foreground">Routing, Security, TCP/UDP</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button size="lg" className="w-full sm:w-auto text-lg px-12 py-6 font-semibold" onClick={handleStartExam}>
            Start Exam
          </Button>
          <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-12 py-6" asChild>
            <Link href="/practice">Category Practice</Link>
          </Button>
        </div>

        <div className="pt-12 border-t border-border">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6 text-center">
            Topic Categories Covered
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map(category => (
              <Badge key={category} variant="secondary" className="px-3 py-1 text-sm bg-secondary/50">
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

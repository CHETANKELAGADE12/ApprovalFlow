'use client';

import { useState } from 'react';
import { Lightbulb, LoaderCircle } from 'lucide-react';

import { suggestApprovers, type SuggestApproversOutput } from '@/ai/flows/suggest-approvers';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

type ApproverSuggestionProps = {
  requestContent: string;
};

export function ApproverSuggestion({ requestContent }: ApproverSuggestionProps) {
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<SuggestApproversOutput | null>(null);
  const { toast } = useToast();

  const handleSuggestApprovers = async () => {
    if (!requestContent.trim()) {
        toast({
            title: 'Content Required',
            description: 'Please enter a title and description for the request first.',
            variant: 'destructive',
        });
        return;
    }
    setLoading(true);
    setSuggestion(null);
    try {
      const result = await suggestApprovers({
        requestContent,
        configurableKeywords: 'budget, marketing, IT, server, hardware, software, finance',
      });
      setSuggestion(result);
    } catch (error) {
      console.error('Error suggesting approvers:', error);
      toast({
        title: 'Error',
        description: 'Failed to get AI suggestions. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Button
        type="button"
        variant="outline"
        onClick={handleSuggestApprovers}
        disabled={loading}
      >
        {loading ? (
          <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Lightbulb className="mr-2 h-4 w-4" />
        )}
        Suggest Approvers with AI
      </Button>

      {suggestion && (
        <Card className="bg-secondary/50">
          <CardHeader>
            <CardTitle className="text-md">AI Suggestions</CardTitle>
            <CardDescription>
              {suggestion.reasoning}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-semibold mb-2">Suggested Approvers:</p>
            <div className="flex flex-wrap gap-2">
              {suggestion.suggestedApprovers.map((approver, index) => (
                <span key={index} className="px-3 py-1 bg-background border rounded-full text-sm">
                  {approver}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

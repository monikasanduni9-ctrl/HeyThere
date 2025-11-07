import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle2, Lightbulb, Loader2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

export interface AIAnalysis {
  missingFields: Array<{
    bugId: string;
    title: string;
    issues: string[];
  }>;
  duplicates: Array<{
    bugIds: string[];
    title: string;
    similarity: number;
  }>;
  suggestions: Array<{
    bugId: string;
    title: string;
    suggestedStatus?: string;
    suggestedPerson?: string;
    summary: string;
  }>;
}

interface AIAnalysisPanelProps {
  open: boolean;
  onClose: () => void;
  analysis: AIAnalysis | null;
  loading?: boolean;
  onApplySuggestions?: () => void;
}

export default function AIAnalysisPanel({
  open,
  onClose,
  analysis,
  loading,
  onApplySuggestions,
}: AIAnalysisPanelProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            AI Bug Analysis
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          </DialogTitle>
        </DialogHeader>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
            <p className="text-sm text-muted-foreground">
              Analyzing bugs with AI...
            </p>
          </div>
        ) : analysis ? (
          <ScrollArea className="flex-1 pr-4">
            <div className="space-y-6 py-4">
              {analysis.missingFields.length > 0 && (
                <div>
                  <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    Missing Fields ({analysis.missingFields.length})
                  </h3>
                  <div className="space-y-3">
                    {analysis.missingFields.map((item, idx) => (
                      <Card key={idx} className="p-4 border-l-4 border-l-destructive">
                        <p className="font-medium text-sm mb-2">
                          {item.bugId}: {item.title}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {item.issues.map((issue, i) => (
                            <Badge key={i} variant="destructive" className="text-xs">
                              {issue}
                            </Badge>
                          ))}
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {analysis.duplicates.length > 0 && (
                <div>
                  <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-chart-4" />
                    Potential Duplicates ({analysis.duplicates.length})
                  </h3>
                  <div className="space-y-3">
                    {analysis.duplicates.map((item, idx) => (
                      <Card key={idx} className="p-4 border-l-4 border-l-chart-4">
                        <p className="font-medium text-sm mb-2">{item.title}</p>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs text-muted-foreground">
                            {item.bugIds.join(', ')}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {item.similarity}% similar
                          </Badge>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {analysis.suggestions.length > 0 && (
                <div>
                  <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-primary" />
                    AI Suggestions ({analysis.suggestions.length})
                  </h3>
                  <div className="space-y-3">
                    {analysis.suggestions.map((item, idx) => (
                      <Card key={idx} className="p-4 border-l-4 border-l-primary">
                        <p className="font-medium text-sm mb-2">
                          {item.bugId}: {item.title}
                        </p>
                        {(item.suggestedStatus || item.suggestedPerson) && (
                          <div className="flex flex-wrap gap-2 mb-2">
                            {item.suggestedStatus && (
                              <Badge variant="outline" className="text-xs">
                                Status: {item.suggestedStatus}
                              </Badge>
                            )}
                            {item.suggestedPerson && (
                              <Badge variant="outline" className="text-xs">
                                Assign: {item.suggestedPerson}
                              </Badge>
                            )}
                          </div>
                        )}
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.summary}
                        </p>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {!analysis.missingFields.length &&
                !analysis.duplicates.length &&
                !analysis.suggestions.length && (
                  <div className="flex flex-col items-center justify-center py-12">
                    <CheckCircle2 className="h-12 w-12 text-chart-2 mb-4" />
                    <h3 className="text-lg font-semibold mb-2">All Good!</h3>
                    <p className="text-sm text-muted-foreground text-center">
                      No issues found. Your bug reports are well-structured.
                    </p>
                  </div>
                )}
            </div>
          </ScrollArea>
        ) : null}

        <DialogFooter>
          <Button variant="outline" onClick={onClose} data-testid="button-close-ai">
            Close
          </Button>
          {analysis && onApplySuggestions && (
            <Button onClick={onApplySuggestions} data-testid="button-apply-suggestions">
              Apply Suggestions
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

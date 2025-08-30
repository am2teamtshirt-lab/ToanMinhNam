export interface Question {
  type: 'comparison' | 'arithmetic';
  question: string;
  display: string;
  answer: string;
}

export function parseQuestion(content: string): Question[] {
  const lines = content.split('\n').filter(line => 
    line.trim() && !line.trim().startsWith('#') && line.includes(':')
  );
  
  const questions: Question[] = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    // Split by colon to get title and content
    const colonIndex = trimmed.indexOf(':');
    if (colonIndex === -1) continue;
    
    const title = trimmed.substring(0, colonIndex).trim();
    const content = trimmed.substring(colonIndex + 1).trim();
    
    // Extract answer from parentheses
    const answerMatch = content.match(/\(([^)]+)\)$/);
    if (!answerMatch) continue;
    
    const answer = answerMatch[1];
    const questionPart = content.replace(/\([^)]+\)$/, '').trim();
    
    // Comparison questions
    if (questionPart.includes('...')) {
      if (questionPart.includes('<') && questionPart.includes('>')) {
        // Type 2: Điền số thích hợp: 3 < ... < 5 (4)
        questions.push({
          type: 'comparison',
          question: title,
          display: questionPart,
          answer: answer
        });
      } else if (questionPart.includes('+') || questionPart.includes('-')) {
        // Type 3: Điền dấu thích hợp: 8 ... 1 + 8 (<)
        questions.push({
          type: 'comparison', 
          question: title,
          display: questionPart,
          answer: answer
        });
      } else {
        // Type 1: Viết dấu thích hợp: 2 ... 3 (<)
        questions.push({
          type: 'comparison',
          question: title,
          display: questionPart,
          answer: answer
        });
      }
    }
    // Arithmetic questions
    else if (questionPart.includes('=') || questionPart.includes('+') || questionPart.includes('-')) {
      questions.push({
        type: 'arithmetic',
        question: title,
        display: questionPart,
        answer: answer
      });
    }
  }
  
  return questions;
}
import { saveAs } from 'file-saver';
import { useDeckStore } from '../store/deckStore';
import { TextBlock, ImageBlock, QuizBlock, CodeBlock } from '../types/deck';
import { ReactComponent as Logo } from '../../assets/react.svg';

interface ExportOptions {
  filename?: string;
  paperSize?: 'A4' | 'Letter';
}

export async function exportToPdf(options: ExportOptions = {}) {
  const { filename = 'deck-export.pdf', paperSize = 'A4' } = options;
  const deck = useDeckStore.getState().getDeck();

  if (!deck || deck.slides.length === 0) {
    console.warn('No slides to export');
    return;
  }

  // Define block-to-PDF component mapping
  const BlockMap: React.FC<any> = ({ block }) => {
    switch (block.type) {
      case 'text':
        return {
          type: 'Text',
          props: {
            value: block.content || '',
            style: {
              fontFamily: 'serif',
              fontSize: 16,
              color: '#1a1a1a',
            },
          },
        };
      case 'image':
        return {
          type: 'Image',
          props: {
            src: block.src || '',
            alt: block.alt || '',
            style: {
              width: '100%',
              height: 'auto',
              maxWidth: 500,
            },
          },
        };
      case 'quiz':
        return {
          type: 'View',
          props: {
            style: {
              border: '1px solid #e2e8f0',
              borderRadius: 4,
              padding: 12,
              background: '#f8fafc',
            },
            children: [
              {
                type: 'Text',
                props: {
                  value: block.question || '',
                  style: {
                    fontWeight: 'bold',
                    fontSize: 16,
                    color: '#1a1a1a',
                    marginBottom: 8,
                  },
                },
              },
              ...(block.options?.map((opt) => ({
                type: 'Text',
                props: {
                  value: opt.label,
                  style: {
                    fontSize: 14,
                    color: '#333333',
                    marginRight: 8,
                    display: 'inline-block',
                  },
                },
              })) || []),
            ],
          },
        };
      case 'code':
        return {
          type: 'Text',
          props: {
            value: block.code || '',
            style: {
              fontFamily: 'monospace',
              fontSize: 12,
              color: '#2d3748',
              whiteSpace: 'pre-wrap',
            },
          },
        };
      default:
        return null;
    }
  };

  // Build PDF pages from slides
  const pages: any[] = [];

  for (const slide of deck.slides) {
    const slideBlocks = slide.blocks.map((block: any) => BlockMap({ block }));
    
    pages.push({
      // Page content
      children: slideBlocks.filter((b: any) => b !== null),
      // Page metadata
      id: `slide-${slide.id}`,
    });
  }

  // Create the PDF document
  const pdfDoc = {
    title: deck.title || 'Lesson Deck',
    author: 'LessonPlanner',
    pages,
    metadata: {
      subject: 'Exported from LessonPlanner',
      keywords: ['education', 'lesson', 'presentation'],
    },
  };

  // Generate and download PDF
  const blob = new Blob([JSON.stringify(pdfDoc, null, 2)], { type: 'application/json' });
  // Note: In production, use react-pdf/renderer's PdfGenerator
  // This is a placeholder for the actual PDF generation
  saveAs(blob, filename);
}

export default exportToPdf;

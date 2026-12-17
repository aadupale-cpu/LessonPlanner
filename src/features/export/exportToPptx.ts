import { saveAs } from 'file-saver';
import pptxgen from 'pptxgenjs';
import { useDeckStore } from '../store/deckStore';
import { Slide } from '../store/deckStore';
import { TextBlock, ImageBlock, QuizBlock, CodeBlock } from '../types/deck';

interface ExportOptions {
  filename?: string;
}

export async function exportToPptx(options: ExportOptions = {}) {
  const { filename = 'deck-export.pptx' } = options;
  const deck = useDeckStore.getState().getDeck();
  
  if (!deck || deck.slides.length === 0) {
    console.warn('No slides to export');
    return;
  }

  const pptx = new pptxgen();

  for (const slide of deck.slides) {
    const pptxSlide = pptx.addSlide({});

    for (const block of slide.blocks) {
      switch (block.type) {
        case 'text': {
          const textBlock = block as TextBlock;
          pptxSlide.addText(textBlock.content || '', {
            x: 50,
            y: 50,
            w: 500,
            h: 100,
            fontSize: 18,
            align: 'left' as const,
          });
          break;
        }
        case 'image': {
          const imageBlock = block as ImageBlock;
          try {
            const response = await fetch(imageBlock.src);
            const blob = await response.blob();
            const imgId = `img-${imageBlock.id}`;
            pptxSlide.addImage(blob, imgId, {
              x: 50,
              y: 50,
              w: 400,
              h: 300,
            });
          } catch (err) {
            console.error('Failed to load image:', imageBlock.src, err);
            // Fallback placeholder
            pptxSlide.addShape('rect', {
              x: 50,
              y: 50,
              w: 400,
              h: 300,
              fill: 'eeeeee',
            }).addText('Image placeholder', {
              x: 50,
              y: 170,
              w: 400,
              h: 50,
              fontSize: 14,
              color: '666666' as const,
              align: 'center' as const,
            });
          }
          break;
        }
        case 'quiz': {
          const quizBlock = block as QuizBlock;
          // Add question as text
          pptxSlide.addText(quizBlock.question || '', {
            x: 50,
            y: 50,
            w: 500,
            h: 50,
            fontSize: 16,
            bold: true,
          });
          // Add options as a group
          let yPos = 100;
          for (const option of quizBlock.options) {
            const optionText = option.label;
            pptxSlide.addText(optionText, {
              x: 50,
              y: yPos,
              w: 400,
              h: 30,
              fontSize: 14,
            });
            yPos += 35;
          }
          break;
        }
        case 'code': {
          const codeBlock = block as CodeBlock;
          pptxSlide.addText(codeBlock.code || '', {
            x: 50,
            y: 50,
            w: 500,
            h: 200,
            fontFamily: 'monospace' as const,
            fontSize: 12,
          });
          break;
        }
        default:
          console.warn('Unknown block type:', block.type);
      }
    }
  }

  // Generate and download PPTX
  const blob = pptx.write({ type: 'blob' });
  saveAs(blob, filename);
}

export default exportToPptx;

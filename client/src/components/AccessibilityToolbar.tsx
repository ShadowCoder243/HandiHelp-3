import { useEffect, useRef } from 'react';
import { Volume2, ZoomIn, ZoomOut, Contrast, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { Card } from '@/components/ui/card';

export function AccessibilityToolbar() {
  const {
    increaseFontSize,
    decreaseFontSize,
    resetFontSize,
    highContrast,
    toggleHighContrast,
    screenReaderActive,
    toggleScreenReader,
    speak,
  } = useAccessibility();

  const previousScreenReaderActive = useRef(screenReaderActive);

  useEffect(() => {
    if (screenReaderActive && !previousScreenReaderActive.current) {
      speak('Lecture vocale activée');
    }
    previousScreenReaderActive.current = screenReaderActive;
  }, [screenReaderActive, speak]);

  return (
    <Card className="fixed bottom-4 right-4 z-50 p-2">
      <div className="flex items-center gap-2">
        <span className="text-xs font-medium text-muted-foreground mr-2">Accessibilité</span>
        
        <Button
          size="icon"
          variant="ghost"
          onClick={decreaseFontSize}
          aria-label="Diminuer la taille du texte"
          data-testid="button-decrease-font"
        >
          <ZoomOut className="h-4 w-4" />
        </Button>

        <Button
          size="icon"
          variant="ghost"
          onClick={increaseFontSize}
          aria-label="Augmenter la taille du texte"
          data-testid="button-increase-font"
        >
          <ZoomIn className="h-4 w-4" />
        </Button>

        <Button
          size="icon"
          variant="ghost"
          onClick={resetFontSize}
          aria-label="Réinitialiser la taille du texte"
          data-testid="button-reset-font"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>

        <div className="w-px h-6 bg-border mx-1" />

        <Button
          size="icon"
          variant={highContrast ? 'default' : 'ghost'}
          onClick={toggleHighContrast}
          aria-label={highContrast ? 'Désactiver le contraste élevé' : 'Activer le contraste élevé'}
          data-testid="button-toggle-contrast"
        >
          <Contrast className="h-4 w-4" />
        </Button>

        <Button
          size="icon"
          variant={screenReaderActive ? 'default' : 'ghost'}
          onClick={toggleScreenReader}
          aria-label={screenReaderActive ? 'Désactiver la lecture vocale' : 'Activer la lecture vocale'}
          data-testid="button-toggle-screen-reader"
        >
          <Volume2 className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}

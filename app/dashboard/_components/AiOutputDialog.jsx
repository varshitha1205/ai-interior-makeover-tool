import React from 'react'
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from '@/components/ui/button'
import ReactBeforeSliderComponent from 'react-before-after-slider-component';
import 'react-before-after-slider-component/dist/build.css';
import { Download } from 'lucide-react';

function AiOutputDialog({openDialog,closeDialog,orgImage,aiImage}) {
  const downloadImage = async () => {
    if (!aiImage) return;
    
    try {
      const response = await fetch('/api/download-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ imageUrl: aiImage })
      });
      
      if (!response.ok) throw new Error('Download failed');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `ai-room-design-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  return (
    <AlertDialog open={openDialog}>
    <AlertDialogContent className="max-w-4xl w-full mx-4">
    <AlertDialogHeader>
      <AlertDialogTitle>Result:</AlertDialogTitle>
      <AlertDialogDescription>
        Compare your original room with the AI-generated design
      </AlertDialogDescription>
    </AlertDialogHeader>
      <div className="w-full h-64 sm:h-80 md:h-96 mt-4">
        {orgImage && aiImage ? (
          <ReactBeforeSliderComponent
            firstImage={{
                imageUrl: orgImage
            }}
            secondImage={{
                imageUrl: aiImage
            }}
            className="w-full h-full"
          />
        ) : (
          <div className="flex items-center justify-center h-full bg-gray-100 rounded">
            <p>Loading images...</p>
          </div>
        )}
      </div>
      <div className="flex flex-col sm:flex-row gap-3 mt-4">
        <Button onClick={downloadImage} className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Download
        </Button>
        <Button onClick={()=>closeDialog(false)} variant="outline">Close</Button>
      </div>
  </AlertDialogContent>
</AlertDialog>
  )
}

export default AiOutputDialog
'use client';

import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import { Card } from '@/components/common/Card';
import { 
  RefreshCcw, 
  Download, 
  Share2, 
  Copy, 
  Printer, 
  CheckCircle2, 
  Loader2,
  FileDown
} from 'lucide-react';
import { PredictionData } from '@/types/prediction';

interface ActionButtonsProps {
  onReset: () => void;
  predictionData: PredictionData;
  triggerToast: (msg: string) => void;
}

export function ActionButtons({
  onReset,
  predictionData,
  triggerToast,
}: ActionButtonsProps) {
  const { diseaseName, confidence, scientificName } = predictionData;
  const [isCopied, setIsCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isDownloadingPDF, setIsDownloadingPDF] = useState(false);

  const handleCopy = async () => {
    try {
      const textToCopy = `Virentis Insight Plant Diagnosis:\nDisease: ${diseaseName}\nScientific Taxonomy: ${scientificName}\nConfidence: ${confidence.toFixed(1)}%\nDate: ${new Date().toLocaleDateString()}`;
      await navigator.clipboard.writeText(textToCopy);
      setIsCopied(true);
      triggerToast('Diagnosis summary copied to clipboard!');
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    setIsDownloadingPDF(true);
    try {
      // Initialize A4 Portrait Document
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageWidth = 210;
      const pageHeight = 297;
      const margin = 20;
      const contentWidth = pageWidth - (margin * 2); // 170mm
      let y = 20;

      // Safe page breaking helper
      const checkPageBreak = (neededHeight: number) => {
        if (y + neededHeight > pageHeight - margin) {
          doc.addPage();
          // Draw watermark or running header
          doc.setFont('Helvetica', 'normal');
          doc.setFontSize(8);
          doc.setTextColor(150, 150, 150);
          doc.text('VIRENTIS INSIGHT - DIAGNOSTIC SUMMARY REPORT', margin, 12);
          doc.setDrawColor(220, 220, 220);
          doc.setLineWidth(0.2);
          doc.line(margin, 14, pageWidth - margin, 14);
          
          y = 20;
        }
      };

      // Header Block
      doc.setFillColor(9, 121, 68); // Rich Forest Emerald Green
      doc.rect(margin, y, contentWidth, 20, 'F');
      
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(255, 255, 255);
      doc.text('VIRENTIS INSIGHT PATHOLOGY REPORT', margin + 6, y + 12);
      
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(200, 230, 210);
      doc.text('AUTOMATED COMPUTER-VISION SPECIMEN ASSESSMENT', margin + 6, y + 16);
      y += 28;

      // Meta Stats Row
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(110, 110, 110);
      doc.text(`Generated: ${predictionData.stats?.timestamp || new Date().toLocaleString()}`, margin, y);
      doc.text(`Report ID: ${predictionData.stats?.predictionId || 'N/A'}`, pageWidth - margin, y, { align: 'right' });
      y += 6;
      
      doc.setDrawColor(220, 220, 220);
      doc.setLineWidth(0.5);
      doc.line(margin, y, pageWidth - margin, y);
      y += 10;

      // 1. Primary Classification Card
      checkPageBreak(55);
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(9, 121, 68);
      doc.text('1. PATHOLOGY CLASSIFICATION', margin, y);
      y += 7;

      const metadataFields = [
        { label: 'Condition Identified:', value: diseaseName },
        { label: 'Scientific Taxonomy:', value: scientificName || 'N/A' },
        { label: 'Host Crop Type:', value: predictionData.cropType || 'N/A' },
        { label: 'Severity Classification:', value: predictionData.severity || 'N/A' },
        { label: 'Classifier Confidence:', value: `${confidence.toFixed(1)}%` },
      ];

      metadataFields.forEach((field) => {
        checkPageBreak(8);
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(70, 70, 70);
        doc.text(field.label, margin + 2, y);
        
        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(30, 30, 30);
        
        if (field.label.includes('Confidence')) {
          doc.setFont('Helvetica', 'bold');
          doc.setTextColor(9, 121, 68);
        } else if (field.label.includes('Severity') && (field.value === 'High' || field.value === 'Critical' || field.value === 'Medium')) {
          doc.setFont('Helvetica', 'bold');
          doc.setTextColor(210, 60, 60); // Alert red
        }
        
        doc.text(field.value, margin + 55, y);
        y += 7.5;
      });
      y += 4;

      // 2. Clinical Description
      if (predictionData.description) {
        checkPageBreak(30);
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(12);
        doc.setTextColor(9, 121, 68);
        doc.text('2. CLINICAL PATHOLOGY DESCRIPTION', margin, y);
        y += 7;

        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        
        const splitDescription = doc.splitTextToSize(predictionData.description, contentWidth - 4);
        const descHeight = splitDescription.length * 5;
        checkPageBreak(descHeight + 4);
        doc.text(splitDescription, margin + 2, y);
        y += descHeight + 8;
      }

      // 3. Observed Symptoms
      if (predictionData.symptoms && predictionData.symptoms.length > 0) {
        checkPageBreak(30);
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(12);
        doc.setTextColor(9, 121, 68);
        doc.text('3. DETECTED SYMPTOMS & PATHOLOGY SIGNS', margin, y);
        y += 7;

        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);

        predictionData.symptoms.forEach((symptom) => {
          const splitSymptom = doc.splitTextToSize(`•  ${symptom}`, contentWidth - 8);
          const itemHeight = splitSymptom.length * 5;
          checkPageBreak(itemHeight + 2);
          doc.text(splitSymptom, margin + 4, y);
          y += itemHeight + 2.5;
        });
        y += 6;
      }

      // 4. Expert Recommendations
      const recs = predictionData.recommendations;
      if (recs && (recs.organic?.length > 0 || recs.chemical?.length > 0 || recs.monitoring?.length > 0)) {
        checkPageBreak(30);
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(12);
        doc.setTextColor(9, 121, 68);
        doc.text('4. PRESCRIBED AGRONOMIC ACTIONS', margin, y);
        y += 8;

        const renderRecGroup = (title: string, items: string[]) => {
          if (!items || items.length === 0) return;
          checkPageBreak(15);
          doc.setFont('Helvetica', 'bold');
          doc.setFontSize(11);
          doc.setTextColor(80, 80, 80);
          doc.text(title, margin + 2, y);
          y += 6;

          doc.setFont('Helvetica', 'normal');
          doc.setFontSize(10);
          doc.setTextColor(60, 60, 60);

          items.forEach((item) => {
            const splitItem = doc.splitTextToSize(`-  ${item}`, contentWidth - 8);
            const itemHeight = splitItem.length * 5;
            checkPageBreak(itemHeight + 2);
            doc.text(splitItem, margin + 6, y);
            y += itemHeight + 2.5;
          });
          y += 4;
        };

        renderRecGroup('Organic Management Protocols', recs.organic);
        renderRecGroup('Chemical Interventions (Apply Safely)', recs.chemical);
        renderRecGroup('Crop Canopy Monitoring Protocols', recs.monitoring);
      }

      // System Telemetry Section
      checkPageBreak(35);
      doc.setDrawColor(230, 230, 230);
      doc.setLineWidth(0.3);
      doc.line(margin, y, pageWidth - margin, y);
      y += 8;

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(110, 110, 110);
      doc.text('SYSTEM DIAGNOSTIC TELEMETRY', margin, y);
      y += 6;

      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(130, 130, 130);
      const telemetryText = `Engine Model: ${predictionData.stats?.modelVersion || 'V-INSIGHT Deep CNN'}   |   Inference Latency: ${predictionData.stats?.inferenceTimeMs || 0}ms   |   Analysis Resolution: ${predictionData.stats?.resolution || '1024x1024 px'}`;
      doc.text(telemetryText, margin, y);
      y += 12;

      // Legal Disclaimer
      checkPageBreak(22);
      doc.setFont('Helvetica', 'italic');
      doc.setFontSize(7);
      doc.setTextColor(150, 150, 150);
      const disclaimerText = 'Disclaimer: Virentis Insight AI pathology reports are generated using neural network image-based classifications. These findings are intended for initial diagnostic triage and screening. Users should consult a certified agronomist or local agricultural extension office before committing substantial capital to chemical treatment regimens.';
      const splitDisclaimer = doc.splitTextToSize(disclaimerText, contentWidth);
      doc.text(splitDisclaimer, margin, y);

      // Trigger standard save dialog
      const fileSafeName = diseaseName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      doc.save(`Virentis-Pathology-Report-${fileSafeName}.pdf`);
      triggerToast('Professional PDF report generated!');
    } catch (err) {
      console.error('Error generating PDF report:', err);
      triggerToast('PDF compilation failed.');
    } finally {
      setIsDownloadingPDF(false);
    }
  };

  const handleDownload = () => {
    setIsDownloading(true);
    try {
      const reportContent = `# Virentis Insight Pathology Report
Generated: ${new Date().toLocaleString()}

## Primary Classification
* **Condition Identified:** ${diseaseName}
* **Scientific Name:** ${scientificName}
* **CNN Classifier Confidence:** ${confidence.toFixed(2)}%

---
*Disclaimer: Virentis Insight deep learning diagnosis reports are for agricultural assessment. Consult regional experts for commercial operations.*
`;
      const blob = new Blob([reportContent], { type: 'text/markdown;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Virentis-Report-${diseaseName.replace(/\s+/g, '-')}.md`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      triggerToast('Pathology report downloaded!');
    } catch (err) {
      console.error('Error downloading report:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Virentis Insight Plant Pathology',
      text: `Plant specimen diagnostics matching ${diseaseName} (${confidence.toFixed(1)}% certainty).`,
      url: window.location.href,
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
        triggerToast('Shared successfully!');
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          console.error('Share failure:', err);
        }
      }
    } else {
      // Fallback copy url
      try {
        await navigator.clipboard.writeText(window.location.href);
        triggerToast('App link copied to clipboard!');
      } catch (e) {
        console.error('Copy share link error:', e);
      }
    }
  };

  return (
    <Card className="p-4 bg-neutral-900 border border-neutral-800 flex flex-wrap items-center justify-between gap-3 shadow-md">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleDownloadPDF}
          disabled={isDownloadingPDF}
          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold rounded-lg text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-lg shadow-emerald-500/10 disabled:opacity-50"
        >
          {isDownloadingPDF ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <FileDown className="w-3.5 h-3.5" />
          )}
          <span>Download PDF Report</span>
        </button>

        <button
          type="button"
          onClick={handleDownload}
          disabled={isDownloading}
          className="px-4 py-2 bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-300 font-semibold rounded-lg text-xs flex items-center gap-1.5 transition-all cursor-pointer"
        >
          {isDownloading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Download className="w-3.5 h-3.5" />
          )}
          <span>Download MD</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="px-4 py-2 bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-300 font-semibold rounded-lg text-xs flex items-center gap-1.5 transition-all cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Share Link</span>
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="px-4 py-2 bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-300 font-semibold rounded-lg text-xs flex items-center gap-1.5 transition-all cursor-pointer"
        >
          {isCopied ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Raw Text</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handlePrint}
          className="px-4 py-2 bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-300 font-semibold rounded-lg text-xs flex items-center gap-1.5 transition-all cursor-pointer md:inline-flex hidden"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print Details</span>
        </button>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="px-4 py-2 bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-300 font-semibold rounded-lg text-xs flex items-center gap-1.5 transition-all cursor-pointer"
      >
        <RefreshCcw className="w-3.5 h-3.5" />
        <span>Scan New Leaf</span>
      </button>
    </Card>
  );
}


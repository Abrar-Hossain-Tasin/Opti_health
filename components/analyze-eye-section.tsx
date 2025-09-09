"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, Eye, Brain, CheckCircle, Loader2 } from "lucide-react"

export function AnalyzeEyeSection() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<string | null>(null)

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      setAnalysisResult(null)
    }
  }

  const handleAnalyze = async () => {
    if (!selectedFile) return

    setIsAnalyzing(true)
    // Simulate analysis delay
    setTimeout(() => {
      setIsAnalyzing(false)
      setAnalysisResult("Analysis complete: No abnormalities detected. Recommend regular checkup in 6 months.")
    }, 3000)
  }

  return (
    <section id="analyze" className="py-12 sm:py-16 md:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4 px-2 sm:px-0">
            Deep Learning – Powered <span className="text-primary">Eye Analysis</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty px-4 sm:px-0">
            Upload your eye image for instant Deep Learning – Powered analysis and preliminary assessment
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-card/80 backdrop-blur-sm border-border/50 mx-2 sm:mx-0">
            <CardHeader className="text-center px-4 sm:px-6 py-4 sm:py-6">
              <div className="mx-auto mb-3 sm:mb-4 p-3 sm:p-4 bg-primary/10 rounded-full w-fit">
                <Brain className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
              </div>
              <CardTitle className="text-xl sm:text-2xl px-2 sm:px-0">Deep Learning Eye Analysis</CardTitle>
              <CardDescription className="text-sm sm:text-base px-2 sm:px-0">
                Our system can detect various eye conditions with high accuracy
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4 sm:space-y-6 px-4 sm:px-6 pb-6 sm:pb-8">
              {/* Upload Section */}
              <div className="border-2 border-dashed border-border rounded-lg p-4 sm:p-6 md:p-8 text-center hover:border-primary/50 transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="eye-image-upload"
                />
                <label htmlFor="eye-image-upload" className="cursor-pointer block">
                  <Upload className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-muted-foreground mx-auto mb-3 sm:mb-4" />
                  <p className="text-base sm:text-lg font-medium text-foreground mb-1 sm:mb-2 px-2">
                    {selectedFile ? selectedFile.name : "Upload Eye Image"}
                  </p>
                  <p className="text-sm sm:text-base text-muted-foreground px-2">
                    Click to select or drag and drop your eye image here
                  </p>
                </label>
              </div>

              {/* Image Preview */}
              {selectedFile && (
                <div className="text-center">
                  <img
                    src={URL.createObjectURL(selectedFile) || "/placeholder.svg"}
                    alt="Selected eye image"
                    className="max-w-[200px] sm:max-w-xs mx-auto rounded-lg shadow-md"
                  />
                </div>
              )}

              {/* Analyze Button */}
              {selectedFile && !analysisResult && (
                <div className="text-center">
                  <Button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    size="lg"
                    className="bg-primary hover:bg-primary/90 w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Eye className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                        Analyze Eye
                      </>
                    )}
                  </Button>
                </div>
              )}

              {/* Analysis Progress */}
              {isAnalyzing && (
                <div className="bg-muted/50 rounded-lg p-4 sm:p-6">
                  <div className="flex items-center justify-center space-x-2 mb-3 sm:mb-4">
                    <Loader2 className="h-5 w-5 sm:h-6 sm:w-6 animate-spin text-primary" />
                    <span className="text-base sm:text-lg font-medium">Analysis in Progress...</span>
                  </div>
                  <div className="w-full bg-border rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full animate-pulse" style={{ width: "75%" }}></div>
                  </div>
                </div>
              )}

              {/* Analysis Result */}
              {analysisResult && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 sm:p-6">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-600 mt-1 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base sm:text-lg font-semibold text-green-800 mb-2">Analysis Complete</h3>
                      <p className="text-sm sm:text-base text-green-700 break-words">{analysisResult}</p>
                      <p className="text-xs sm:text-sm text-green-600 mt-2">
                        *This is a preliminary analysis. Please consult with our specialists for a comprehensive
                        examination.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

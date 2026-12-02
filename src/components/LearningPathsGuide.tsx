import { useState } from 'react';
import { ChevronRight, Clock, Award, Target, BookOpen, Zap, Home } from 'lucide-react';
import {
  ALL_LEARNING_PATHS,
  LearningPath,
  PathStep,
  getRecommendedPath,
} from '../data/learningPaths';
import { useLearning } from '../context/LearningContext';

export function LearningPathsGuide() {
  const { navigate } = useLearning();
  const [selectedPath, setSelectedPath] = useState<string | null>(null);
  const [expandedStep, setExpandedStep] = useState<string | null>(null);

  const currentPath = selectedPath ? ALL_LEARNING_PATHS.find((p) => p.id === selectedPath) : null;

  const getPathIcon = (pathId: string) => {
    switch (pathId) {
      case 'ewm-specialist':
        return <Award className="w-5 h-5 text-primary" />;
      case 'ewm-quick-start':
        return <Zap className="w-5 h-5 text-primary" />;
      case 'sap-foundation':
        return <BookOpen className="w-5 h-5 text-primary" />;
      case 'aiml-learning':
        return <Zap className="w-5 h-5 text-secondary" />;
      case 'arabic-learning':
        return <BookOpen className="w-5 h-5 text-orange-600" />;
      case 'german-learning':
        return <BookOpen className="w-5 h-5 text-indigo-600" />;
      case 'complete-90-day':
        return <Award className="w-5 h-5 text-purple-600" />;
      default:
        return <Target className="w-5 h-5 text-primary" />;
    }
  };

  const getLevelBadgeColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-green-100 text-green-700';
      case 'intermediate':
        return 'bg-blue-100 text-blue-700';
      case 'advanced':
        return 'bg-purple-100 text-purple-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Target className="w-6 h-6 text-primary" />
          <h1 className="text-3xl font-bold">Learning Paths</h1>
        </div>
        <p className="text-on-surface-variant text-lg">
          Choose a structured learning path designed for your experience level and goals.
        </p>
      </div>

      {!selectedPath ? (
        // Path Selection Grid
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {ALL_LEARNING_PATHS.map((path) => (
            <button
              key={path.id}
              onClick={() => setSelectedPath(path.id)}
              className="p-6 rounded-lg border border-outline-variant hover:border-primary hover:shadow-md transition-all bg-surface text-left group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-primary-container rounded-lg group-hover:bg-primary group-hover:text-on-primary transition-colors">
                  {getPathIcon(path.id)}
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getLevelBadgeColor(path.level)}`}>
                  {path.level.charAt(0).toUpperCase() + path.level.slice(1)}
                </div>
              </div>

              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                {path.name}
              </h3>
              <p className="text-on-surface-variant text-sm mb-4 h-10 line-clamp-2">
                {path.description}
              </p>

              <div className="space-y-2 mb-4 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>{path.totalHours} hours total</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-primary" />
                  <span>{path.steps.length} steps</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-primary" />
                  <span>{path.estimatedCompletionDays} days</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                Start Path
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>
          ))}
        </div>
      ) : currentPath ? (
        // Path Detail View
        <div className="space-y-6">
          {/* Back Button */}
          <button
            onClick={() => setSelectedPath(null)}
            className="flex items-center gap-2 text-primary hover:text-primary-fixed transition-colors mb-4"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            Back to Paths
          </button>

          {/* Path Header */}
          <div className="bg-gradient-to-r from-primary-container to-secondary-container p-8 rounded-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  {getPathIcon(currentPath.id)}
                  <h2 className="text-3xl font-bold">{currentPath.name}</h2>
                </div>
                <p className="text-on-surface-variant text-lg mb-4">
                  {currentPath.description}
                </p>
              </div>
              <div className={`px-4 py-2 rounded-full font-semibold text-sm ${getLevelBadgeColor(currentPath.level)}`}>
                {currentPath.level.toUpperCase()}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white bg-opacity-20 backdrop-blur-sm p-3 rounded-lg">
                <div className="text-xs font-semibold mb-1">Total Duration</div>
                <div className="text-xl font-bold">{currentPath.totalHours}h</div>
              </div>
              <div className="bg-white bg-opacity-20 backdrop-blur-sm p-3 rounded-lg">
                <div className="text-xs font-semibold mb-1">Learning Steps</div>
                <div className="text-xl font-bold">{currentPath.steps.length}</div>
              </div>
              <div className="bg-white bg-opacity-20 backdrop-blur-sm p-3 rounded-lg">
                <div className="text-xs font-semibold mb-1">Estimated Time</div>
                <div className="text-xl font-bold">{currentPath.estimatedCompletionDays}d</div>
              </div>
              <div className="bg-white bg-opacity-20 backdrop-blur-sm p-3 rounded-lg">
                <div className="text-xs font-semibold mb-1">Progress</div>
                <div className="text-xl font-bold">{currentPath.progressPercentage}%</div>
              </div>
            </div>
          </div>

          {/* Key Outcomes */}
          <div className="bg-surface border border-outline-variant rounded-lg p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              Key Outcomes
            </h3>
            <ul className="space-y-2">
              {currentPath.keyOutcomes.map((outcome, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <span className="text-on-surface">{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Learning Steps Timeline */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Learning Steps
            </h3>

            <div className="space-y-3">
              {currentPath.steps.map((step, idx) => (
                <StepCard
                  key={step.id}
                  step={step}
                  stepNumber={idx + 1}
                  isExpanded={expandedStep === step.id}
                  onToggle={() => setExpandedStep(expandedStep === step.id ? null : step.id)}
                  isCompleted={idx < currentPath.completedSteps}
                  prerequisites={step.prerequisites}
                />
              ))}
            </div>
          </div>

          {/* Modules Overview */}
          <div className="bg-surface border border-outline-variant rounded-lg p-6">
            <h3 className="text-lg font-bold mb-4">SAP Modules Covered</h3>
            <div className="flex flex-wrap gap-2">
              {currentPath.modules.map((module) => (
                <div key={module} className="px-3 py-1 bg-primary-container text-on-primary-container rounded-full text-sm font-semibold">
                  {module}
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-primary to-primary-fixed p-6 rounded-lg text-on-primary">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-lg font-bold mb-1">Ready to start?</h4>
                <p className="text-sm opacity-90">
                  Begin with Step 1 and progress through the structured curriculum.
                </p>
              </div>
              <button
                onClick={() => navigate('roadmap')}
                className="px-6 py-2 bg-on-primary text-primary rounded-full font-semibold hover:shadow-lg transition-shadow"
              >
                Start Learning
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

interface StepCardProps {
  step: PathStep;
  stepNumber: number;
  isExpanded: boolean;
  onToggle: () => void;
  isCompleted: boolean;
  prerequisites?: string[];
}

function StepCard({
  step,
  stepNumber,
  isExpanded,
  onToggle,
  isCompleted,
  prerequisites,
}: StepCardProps) {
  const getLearningStyleColor = (style: string) => {
    switch (style) {
      case 'conceptual':
        return 'bg-blue-100 text-blue-700';
      case 'hands-on':
        return 'bg-green-100 text-green-700';
      case 'scenario-based':
        return 'bg-purple-100 text-purple-700';
      case 'mixed':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div
      className={`border border-outline-variant rounded-lg overflow-hidden transition-all ${
        isExpanded ? 'bg-surface border-primary' : 'bg-surface hover:border-primary hover:shadow-sm'
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-start justify-between hover:bg-surface-dim transition-colors"
      >
        <div className="flex items-start gap-4 text-left">
          {/* Step Circle */}
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0 text-sm ${
            isCompleted
              ? 'bg-green-100 text-green-700'
              : 'bg-primary-container text-on-primary-container'
          }`}>
            {stepNumber}
          </div>

          {/* Content */}
          <div>
            <h4 className="text-lg font-bold mb-1">{step.title}</h4>
            <p className="text-on-surface-variant text-sm mb-2">{step.description}</p>
            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-2 py-1 rounded text-xs font-semibold ${getLearningStyleColor(step.learningStyle)}`}>
                {step.learningStyle.charAt(0).toUpperCase() + step.learningStyle.slice(1)}
              </span>
              <span className="text-xs text-on-surface-variant flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {step.estimatedHours}h
              </span>
            </div>
          </div>
        </div>

        <ChevronRight
          className={`w-5 h-5 text-primary transition-transform flex-shrink-0 ${
            isExpanded ? 'rotate-90' : ''
          }`}
        />
      </button>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="border-t border-outline-variant px-6 py-4 bg-surface-dim space-y-4">
          {/* Key Objectives */}
          <div>
            <h5 className="font-semibold mb-2 flex items-center gap-2">
              <Target className="w-4 h-4 text-primary" />
              Learning Objectives
            </h5>
            <ul className="space-y-1 ml-6">
              {step.keyObjectives.map((obj, idx) => (
                <li key={idx} className="text-sm text-on-surface list-disc">
                  {obj}
                </li>
              ))}
            </ul>
          </div>

          {/* T-Codes */}
          {step.tCodes && step.tCodes.length > 0 && (
            <div>
              <h5 className="font-semibold mb-2">Key T-Codes</h5>
              <div className="flex flex-wrap gap-2">
                {step.tCodes.map((code) => (
                  <code key={code} className="px-2 py-1 bg-surface text-on-surface-variant rounded text-xs font-mono border border-outline-variant">
                    {code}
                  </code>
                ))}
              </div>
            </div>
          )}

          {/* Resources */}
          <div>
            <h5 className="font-semibold mb-2">Resources</h5>
            <ul className="space-y-1">
              {step.resources.map((resource, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-primary font-semibold capitalize">{resource.type}:</span>
                  <span>{resource.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Success Criteria */}
          <div>
            <h5 className="font-semibold mb-2 flex items-center gap-2">
              <Award className="w-4 h-4 text-primary" />
              Success Criteria
            </h5>
            <ul className="space-y-1 ml-6">
              {step.successCriteria.map((criteria, idx) => (
                <li key={idx} className="text-sm text-on-surface list-disc">
                  {criteria}
                </li>
              ))}
            </ul>
          </div>

          {/* Prerequisites */}
          {prerequisites && prerequisites.length > 0 && (
            <div>
              <h5 className="font-semibold mb-2 text-warning">Prerequisites</h5>
              <p className="text-sm text-on-surface-variant">
                Complete previous steps before starting this module.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

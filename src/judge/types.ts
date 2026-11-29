export interface BaseRequirement {
    id: string;
    description: string;
  }
  
  export interface StructureRequirement extends BaseRequirement {
    type: 'structure';
    selector: string;
    minCount?: number;
    count?: number;
  }
  
  export interface StyleRequirement extends BaseRequirement {
    type: 'style';
    selector: string;
    property: string;
    expected: string | RegExp;
  }
  
  export interface CssRuleRequirement extends BaseRequirement {
    type: 'css-rule';
    selectorText: string;
    property: string;
    expected: string | RegExp;
  }
  
  export interface InteractionRequirement extends BaseRequirement {
    type: 'interaction';
    script: string;
    timeoutMs?: number;
  }
  
  export type Requirement =
    | StructureRequirement
    | StyleRequirement
    | CssRuleRequirement
    | InteractionRequirement;
  
  export interface CheckResult {
    id: string;
    description: string;
    passed: boolean;
    message?: string;
  }
  
  export interface JudgeResult {
    passed: boolean;
    score: number;
    total: number;
    passedCount: number;
    items: CheckResult[];
    durationMs: number;
  }
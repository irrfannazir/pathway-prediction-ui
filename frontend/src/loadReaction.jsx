const MOCK_PATHWAYS = {
  Glucose: [
    [
      { type: "Phosphorylation",   enzyme: "Hexokinase",            ruleId: "RXN-HK-001",   reactant: "OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1O", product: "OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1OP(=O)(O)O" },
      { type: "Isomerization",     enzyme: "Phosphoglucose isomerase", ruleId: "RXN-PGI-002", reactant: "OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1OP(=O)(O)O", product: "OC[C@@H]1OC(O)[C@@H](O)[C@H](O)[C@H]1OP(=O)(O)O" },
      { type: "Phosphorylation",   enzyme: "Phosphofructokinase",    ruleId: "RXN-PFK-003",   reactant: "OC[C@@H]1OC(O)[C@@H](O)[C@H](O)[C@H]1OP(=O)(O)O", product: "OP(=O)(O)OC[C@@H]1OC(O)[C@@H](O)[C@H](O)[C@H]1OP(=O)(O)O" },
      { type: "Aldol cleavage",    enzyme: "Aldolase",              ruleId: "RXN-ALD-004",   reactant: "OP(=O)(O)OC[C@@H]1OC(O)[C@@H](O)[C@H](O)[C@H]1OP(=O)(O)O", product: "O=CC(O)COP(=O)(O)O" },
      { type: "Oxidoreduction",    enzyme: "GAPDH",                 ruleId: "RXN-GAP-005",   reactant: "O=CC(O)COP(=O)(O)O", product: "OC(=O)C(O)COP(=O)(O)O" },
    ],
    [
      { type: "Phosphorylation",   enzyme: "Hexokinase",            ruleId: "RXN-HK-001",   reactant: "OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1O", product: "OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1OP(=O)(O)O" },
      { type: "Oxidation",         enzyme: "Glucose-6-phosphate dehydrogenase", ruleId: "RXN-G6PD-011", reactant: "OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1OP(=O)(O)O", product: "OC1OC(COP(=O)(O)O)[C@@H](O)[C@H](O)[C@@H]1=O" },
      { type: "Decarboxylation",   enzyme: "6-Phosphogluconate decarboxylase", ruleId: "RXN-6PGD-012", reactant: "OC1OC(COP(=O)(O)O)[C@@H](O)[C@H](O)[C@@H]1=O", product: "O=CC(O)[C@@H](O)[C@H](O)COP(=O)(O)O" },
    ],
  ],
  Pyruvate: [
    [
      { type: "Decarboxylation",   enzyme: "Pyruvate dehydrogenase", ruleId: "RXN-PDH-010",  reactant: "CC(=O)C(=O)O", product: "CC=O" },
      { type: "Condensation",      enzyme: "Acetyl-CoA synthetase",  ruleId: "RXN-ACS-011",  reactant: "CC=O", product: "CC(=O)SCCNC(=O)CCNC(=O)..." },
      { type: "Carboxylation",     enzyme: "Pyruvate carboxylase",   ruleId: "RXN-PCA-012",  reactant: "CC(=O)C(=O)O", product: "OC(=O)CC(=O)C(=O)O" },
    ],
    [
      { type: "Reduction",         enzyme: "Lactate dehydrogenase",  ruleId: "RXN-LDH-020",  reactant: "CC(=O)C(=O)O", product: "C[C@@H](O)C(=O)O" },
      { type: "Phosphorylation",   enzyme: "Pyruvate kinase",        ruleId: "RXN-PK-021",   reactant: "C[C@@H](O)C(=O)O", product: "CC(=O)C(=O)OP(=O)(O)O" },
    ],
  ],
  Acetyl_CoA: [
    [
      { type: "Condensation",      enzyme: "Citrate synthase",       ruleId: "RXN-CS-030",   reactant: "CC(=O)SCCNC(=O)...", product: "OC(CC(=O)O)(C(=O)O)CC(=O)O" },
      { type: "Dehydration",       enzyme: "Aconitase",              ruleId: "RXN-ACN-031",  reactant: "OC(CC(=O)O)(C(=O)O)CC(=O)O", product: "OC(=C(CC(=O)O)C(=O)O)CC(=O)O" },
      { type: "Hydration",         enzyme: "Aconitase",              ruleId: "RXN-ACN-032",  reactant: "OC(=C(CC(=O)O)C(=O)O)CC(=O)O", product: "OC(CC(=O)O)(C(=O)O)C(O)C(=O)O" },
    ],
  ],
  Ethanol: [
    [
      { type: "Oxidation",         enzyme: "Alcohol dehydrogenase",  ruleId: "RXN-ADH-040",  reactant: "CCO", product: "CC=O" },
      { type: "Oxidation",         enzyme: "Aldehyde dehydrogenase", ruleId: "RXN-ALDH-041", reactant: "CC=O", product: "CC(=O)O" },
    ],
    [
      { type: "Phosphorylation",   enzyme: "Ethanol kinase",         ruleId: "RXN-EK-050",   reactant: "CCO", product: "CCOP(=O)(O)O" },
      { type: "Hydrolysis",        enzyme: "Phosphatase",            ruleId: "RXN-PH-051",   reactant: "CCOP(=O)(O)O", product: "CCO" },
    ],
  ],
  default: [
    [
      { type: "Hydrolysis",        enzyme: "Generic hydrolase",      ruleId: "RXN-GEN-001",  reactant: "C(C(=O)O)N", product: "CC(=O)O" },
      { type: "Oxidation",         enzyme: "Generic oxidase",        ruleId: "RXN-GEN-002",  reactant: "CC(=O)O", product: "O=C=O" },
    ],
  ],
};

function loadReaction(reactantNames = [], productNames = []) {
  if (!reactantNames.length) return MOCK_PATHWAYS.default;

  const key = reactantNames[0].replace(/-/g, "_");

  const pathways =
    MOCK_PATHWAYS[key] ||
    MOCK_PATHWAYS[reactantNames[0]] ||
    MOCK_PATHWAYS.default;

  console.log(reactantNames, productNames);
  
  return pathways;
}

export default loadReaction;
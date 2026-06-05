export const snapshot = {
  platform: "Okta",
  title: "Okta App Sprawl Retirement Board",
  domain: "Identity cost and risk",
  boardQuestion: "Which Okta apps should be retired, consolidated, or forced through access review?",
  liveSurface: "https://okta.kineticgain.com/",
  signals: [
  {
    "Confidence": 91,
    "Owner": "Identity engineering",
    "Recoverable": 22000,
    "Severity": 80,
    "Action": "Retire or justify active assignments",
    "Name": "Dormant SAML app with active assignments",
    "Area": "app sprawl"
  },
  {
    "Confidence": 87,
    "Owner": "IAM governance",
    "Recoverable": 0,
    "Severity": 84,
    "Action": "Remove orphaned admin group and document exception",
    "Name": "Orphaned admin group",
    "Area": "privilege"
  },
  {
    "Confidence": 83,
    "Owner": "SaaS finance",
    "Recoverable": 16000,
    "Severity": 68,
    "Action": "Consolidate duplicate app estate and recover unused licenses",
    "Name": "Duplicate app license lane",
    "Area": "cost"
  }
]
};

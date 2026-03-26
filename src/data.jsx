import React from 'react';
import { Factory, Beaker, TrendingUp, ShieldCheck, Settings, Users } from 'lucide-react';

export const data = {
  stats: [
    { label: 'PROJECTS COMPLETED', value: '1,200+' },
    { label: 'YEARS OF EXPERTISE', value: '32+' },
    { label: 'COUNTRIES SERVED', value: '15+' },
    { label: 'STAFF ENGINEERS', value: '250+' },
  ],
  
  products: [
    {
      name: 'Elastomer Bearings',
      category: 'Bridge Components',
      description: 'Engineered for high-load structural transitions, our elastomeric bearings provide exceptional durability and maintenance-free service of over 32 years.',
      features: ['Up to 5000kN capacity', 'Natural Rubber & Chloroprene', 'UV Resistant Shielding', 'Zero Maintenance Design'],
    },
    {
      name: 'Pot Bearings',
      category: 'Heavy Structural',
      description: 'Precision components designed for complex rotations and high horizontal loads in suspension bridges and skyscraper foundations.',
      features: ['Multidirectional Rotation', 'High Horizontal Strength', 'PTFE Sliding Surfaces', 'Anti-Corrosive Coating'],
    },
    {
      name: 'Custom Rubber Pads',
      category: 'Infrastructure',
      description: 'Vibration isolation and sound dampening pads for railway tracks, metro tunnels, and heavy machinery foundations.',
      features: ['Dynamic Load Support', 'Acoustic Insulation', 'Oil & Chemical Resistant', 'Custom Dimensions'],
    },
    {
      name: 'Expansion Joints',
      category: 'Highway Components',
      description: 'Structural gap-filling solutions that accommodate bridge movement while ensuring a smooth surface for vehicle transit.',
      features: ['Silent Operation', 'Watertight Sealing', 'Easy Replacement', 'High Durability Plate'],
    },
    {
      name: 'Compression Seals',
      category: 'Roadways',
      description: 'Pre-formed elastic seals for road joints, ensuring protection against water ingress and debris in concrete slabs.',
      features: ['High Recovery Rate', 'Extreme Temperature Proof', 'UV Stable Material', 'Quick Installation'],
    },
    {
      name: 'Industrial Bumpers',
      category: 'Safety & Protection',
      description: 'Heavy-duty dock bumpers and machinery guards designed to absorb high-impact forces without deformation.',
      features: ['Tear Resistant', 'Steel Reinforcement Opt', 'Energy Dissipative', 'Modular Fitting'],
    }
  ],
  
  facilities: [
    {
      icon: <Factory size={24} />,
      title: 'Massive Production Line',
      description: '45,000 sq.ft production floor with 40+ automated hydraulic presses.',
    },
    {
      icon: <Beaker size={24} />,
      title: 'Advanced Quality Lab',
      description: 'NABL accredited facility for real-world stress and environmental testing.',
    },
    {
      icon: <ShieldCheck size={24} />,
      title: 'ISO Certified Plant',
      description: 'Operating under global quality standards (ISO 9001:2015).',
    },
    {
      icon: <Users size={24} />,
      title: 'Expert Engineering Team',
      description: 'Dedicated R&D department focusing on polymer science and structural design.',
    }
  ],
  
  certifications: [
    { name: 'ISO 9001:2015', org: 'QMS CERTIFICATION' },
    { name: 'BIS CERTIFIED', org: 'BUREAU OF INDIAN STANDARDS' },
    { name: 'EN 1337-3', org: 'EUROPEAN STANDARD COMPLIANCE' }
  ]
};

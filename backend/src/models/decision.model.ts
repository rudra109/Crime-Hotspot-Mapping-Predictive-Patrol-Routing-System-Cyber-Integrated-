import { Entity, PrimaryColumn, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('decision_scenarios')
export class DecisionScenario {
  @PrimaryColumn({ type: 'varchar', length: 100 })
  id!: string;

  @Column({ type: 'varchar', length: 200 })
  name!: string;

  @Column({ type: 'text' })
  description!: string;

  @Column({ type: 'varchar', length: 50 })
  hazardLevel!: 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';

  @Column({ type: 'int', default: 6 })
  baseSecurityUnitsNeeded!: number;

  @Column({ type: 'varchar', length: 200 })
  expectedCrowdDensity!: string;

  @Column({ type: 'float', default: 5.0 })
  targetResponseMins!: number;

  @Column({ type: 'jsonb', nullable: true })
  sectorMultipliers!: Record<string, number>;

  @Column({ type: 'jsonb', nullable: true })
  recommendedConstraints!: Array<{
    id: string;
    type: 'road_closure' | 'curfew' | 'weather' | 'vip_area' | 'construction';
    lat: number;
    lng: number;
    radius: number;
    description: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
  }>;

  @Column({ type: 'boolean', default: false })
  isSystemDefault!: boolean;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}

@Entity('simulation_history')
export class SimulationHistory {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 100 })
  scenarioId!: string;

  @Column({ type: 'varchar', length: 200 })
  scenarioName!: string;

  @Column({ type: 'float' })
  crowdMultiplier!: number;

  @Column({ type: 'float' })
  securityMultiplier!: number;

  @Column({ type: 'int' })
  targetUnits!: number;

  @Column({ type: 'int' })
  availableUnits!: number;

  @Column({ type: 'int' })
  resourceDeficit!: number;

  @Column({ type: 'jsonb', nullable: true })
  sectorMultipliers!: Record<string, number>;

  @Column({ type: 'jsonb', nullable: true })
  advisories!: string[];

  @Column({ type: 'int' })
  confidenceScore!: number;

  @CreateDateColumn()
  timestamp!: Date;
}

@Entity('applied_tactical_decisions')
export class AppliedTacticalDecision {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 100 })
  scenarioId!: string;

  @Column({ type: 'varchar', length: 200 })
  scenarioName!: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  alertId!: string;

  @Column({ type: 'jsonb', nullable: true })
  appliedConstraints!: any[];

  @Column({ type: 'jsonb', nullable: true })
  appliedDispatches!: any[];

  @CreateDateColumn()
  timestamp!: Date;
}

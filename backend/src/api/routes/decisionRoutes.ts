import { Router } from 'express';
import {
  getProfiles,
  runSimulation,
  calculateResourcePlan,
  getPatrolEfficiencyMetrics,
  applyDecisionStrategy,
  getSimulationHistory,
  getAppliedDecisions
} from '../controllers/decisionController';

const router = Router();

router.get('/profiles', getProfiles);
router.post('/simulate', runSimulation);
router.post('/plan', calculateResourcePlan);
router.get('/metrics', getPatrolEfficiencyMetrics);
router.post('/apply', applyDecisionStrategy);
router.get('/simulations', getSimulationHistory);
router.get('/applications', getAppliedDecisions);

export default router;

import { modelList } from '@/components/obo/runtime/index.mjs';
import { domains } from '@/components/obo/simulation/SimulationEditor';

/** 목록 화면과 이전·다음 이동이 같은 순서를 쓰도록 영역별로 묶는다 */
export const demoGroups = Object.entries(domains)
  .map(([domain, label]) => ({ domain, label, models: modelList.filter(m => m.domain === domain) }))
  .filter(group => group.models.length > 0);
export const demoModels = demoGroups.flatMap(group => group.models);

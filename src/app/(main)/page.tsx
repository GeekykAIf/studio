
import { RoutePlannerForm } from '@/components/route-planner-form';
import { Suspense } from 'react';

export default function Home() {
  return (
    <div>
      <Suspense fallback={<div>Loading form...</div>}>
        <RoutePlannerForm />
      </Suspense>
    </div>
  );
}

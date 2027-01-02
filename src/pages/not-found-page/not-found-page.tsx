import { PageLayout } from '@/components/page-layout/page-layout';

export const NotFoundPage = (): React.JSX.Element => {
  return (
    <PageLayout className="p-30">
      <h2 className="text text_type_main-medium">404. Ресурс не найден</h2>
    </PageLayout>
  );
};

import StyleDivider from 'src/components/shared/StyleDivider';
import StyleAwareWrapper from 'src/components/shared/StyleAwareWrapper';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import FormCompo from 'src/components/form';

const BCrumb = [{ to: '/', title: 'Trang chủ' }, { title: 'Cài đặt' }];

function FormPage() {
  return (
    <StyleAwareWrapper lyraClassName="flex flex-col p-px gap-px bg-border">
      <BreadcrumbComp title="Cài Đặt & Cấu Hình Hệ Thống" items={BCrumb} />
      <StyleDivider />
      <FormCompo />
    </StyleAwareWrapper>
  );
}

export default FormPage;


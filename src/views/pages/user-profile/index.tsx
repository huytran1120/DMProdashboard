import UserProfile from 'src/components/user-profile';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import StyleAwareWrapper from 'src/components/shared/StyleAwareWrapper';
import StyleDivider from 'src/components/shared/StyleDivider';

const BCrumb = [{ to: '/', title: 'Trang chủ' }, { title: 'Hồ sơ nhân viên' }];

function UserProfilePage() {
  return (
    <StyleAwareWrapper lyraClassName="flex flex-col p-px gap-px bg-border">
      <BreadcrumbComp title="Quản Lý Hồ Sơ Nhân Viên" items={BCrumb} />
      <StyleDivider />
      <UserProfile />
    </StyleAwareWrapper>
  );
}

export default UserProfilePage;


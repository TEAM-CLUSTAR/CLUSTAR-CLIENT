import type { Meta, StoryObj } from '@storybook/react';

import InlineBanner from './inline-banner';

const meta: Meta<typeof InlineBanner> = {
  title: 'Components/InlineBanner',
  component: InlineBanner,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      description: '안내 종류',
      control: 'select',
      options: ['info', 'success', 'warning', 'error'],
    },
    message: { description: '안내 문구', control: 'text' },
    action: { description: '오른쪽 텍스트 액션' },
    onClose: { description: '닫기 버튼 클릭' },
  },
  decorators: [
    (Story) => (
      <div style={{ width: '36rem' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof InlineBanner>;

export const Default: Story = {
  args: {
    message: '재생성하면 지금 결과는 사라져요. 필요하면 먼저 저장해 주세요.',
  },
};

export const Closable: Story = {
  args: {
    message: '재생성하면 지금 결과는 사라져요. 필요하면 먼저 저장해 주세요.',
    onClose: () => {},
  },
};

export const WithAction: Story = {
  args: {
    type: 'error',
    message: '문장을 다듬지 못했어요. 다시 시도해 주세요.',
    action: { text: '다시 시도', onClick: () => {} },
  },
};

export const AllTypes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.6rem' }}>
      <InlineBanner message="재생성하면 지금 결과는 사라져요. 필요하면 먼저 저장해 주세요." />
      <InlineBanner
        type="success"
        message="검토를 마쳤어요. 반영한 문장이 본문에 들어갔으니 확인해 보세요."
      />
      <InlineBanner
        type="warning"
        message="메모는 10개까지 담을 수 있어요. 하나를 빼고 추가해 주세요."
      />
      <InlineBanner
        type="error"
        message="저장하지 못했어요. 네트워크 연결을 확인한 뒤 다시 시도해 주세요."
      />
    </div>
  ),
};

import type { Meta, StoryObj } from '@storybook/react';

import Button from '../button/button';
import Tooltip from './tooltip';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: '툴팁에 보여 줄 글자',
    },
    position: {
      control: 'inline-radio',
      options: ['top', 'bottom', 'left', 'right'],
      description: '툴팁이 뜨는 방향',
    },
    align: {
      control: 'inline-radio',
      options: ['center', 'start', 'end'],
      description: '화살표 위치 (top/bottom에서만 적용)',
    },
    disabled: {
      control: 'boolean',
      description: '툴팁을 띄우지 않음',
    },
    children: {
      control: false,
      description: '호버하면 툴팁을 띄우는 요소',
    },
  },
  args: {
    text: '사이드바 접기',
    children: <Button variant="secondary">호버해 보세요</Button>,
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Top: Story = {};

export const Bottom: Story = {
  args: { position: 'bottom' },
};

export const Left: Story = {
  args: { position: 'left' },
};

export const Right: Story = {
  args: { position: 'right' },
};

export const AlignStart: Story = {
  args: { align: 'start' },
};

export const AlignEnd: Story = {
  args: { align: 'end' },
};

export const LongText: Story = {
  args: {
    text: '최대 너비 240px을 넘는 긴 설명은 이렇게 다음 줄로 자연스럽게 넘어가요.',
  },
};

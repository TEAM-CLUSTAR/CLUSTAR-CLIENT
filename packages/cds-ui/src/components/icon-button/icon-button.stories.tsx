import type { Meta, StoryObj } from '@storybook/react';

import IconButton from './icon-button';

const meta = {
  title: 'Components/IconButton',
  component: IconButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    icon: 'ic_trash_16',
    label: '삭제',
    size: 'sm',
    variant: 'ghost',
    isSelected: false,
    disabled: false,
  },
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: (args) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, auto)',
        gap: '1.6rem',
        alignItems: 'center',
      }}
    >
      {(['ghost', 'subtle'] as const).flatMap((variant) =>
        (['sm', 'md', 'lg'] as const).map((size) => (
          <div key={`${variant}-${size}`} style={{ display: 'contents' }}>
            <IconButton {...args} variant={variant} size={size} />
            <IconButton {...args} variant={variant} size={size} isSelected />
            <IconButton {...args} variant={variant} size={size} disabled />
            <span>{`${variant} / ${size}`}</span>
          </div>
        )),
      )}
    </div>
  ),
};

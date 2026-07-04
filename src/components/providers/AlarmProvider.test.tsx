import { render, screen, act, fireEvent } from '@testing-library/react';
import { AlarmProvider, useAlarm } from './AlarmProvider';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';

// A simple test component to consume the context
function TestComponent() {
  const { triggerMissedTask, missedCount } = useAlarm();
  
  return (
    <div>
      <span data-testid="missed-count">{missedCount}</span>
      <button onClick={() => triggerMissedTask('Test Task')}>Trigger Miss</button>
    </div>
  );
}

describe('AlarmProvider', () => {
  beforeEach(() => {
    // Mock the global Audio constructor
    global.Audio = class {
      play = vi.fn().mockResolvedValue(undefined);
      pause = vi.fn();
      loop = false;
      currentTime = 0;
    } as any;
  });

  it('initializes with 0 missed count', () => {
    render(
      <AlarmProvider>
        <TestComponent />
      </AlarmProvider>
    );
    
    expect(screen.getByTestId('missed-count').textContent).toBe('0');
  });

  it('increments missed count and opens modal on trigger', () => {
    render(
      <AlarmProvider>
        <TestComponent />
      </AlarmProvider>
    );
    
    const triggerBtn = screen.getByText('Trigger Miss');
    fireEvent.click(triggerBtn);
    
    expect(screen.getByTestId('missed-count').textContent).toBe('1');
    expect(screen.getByText(/Attention Required/i)).toBeInTheDocument();
  });

  it('shows critical alert when missed count reaches 3', () => {
    render(
      <AlarmProvider>
        <TestComponent />
      </AlarmProvider>
    );
    
    const triggerBtn = screen.getByText('Trigger Miss');
    fireEvent.click(triggerBtn);
    fireEvent.click(triggerBtn);
    fireEvent.click(triggerBtn); // 3rd miss
    
    expect(screen.getByTestId('missed-count').textContent).toBe('3');
    expect(screen.getByText(/CRITICAL ALERT/i)).toBeInTheDocument();
  });

  it('resets critical state when acknowledged', () => {
    render(
      <AlarmProvider>
        <TestComponent />
      </AlarmProvider>
    );
    
    const triggerBtn = screen.getByText('Trigger Miss');
    fireEvent.click(triggerBtn);
    fireEvent.click(triggerBtn);
    fireEvent.click(triggerBtn); // 3rd miss
    
    const ackBtn = screen.getByText('ACKNOWLEDGE');
    fireEvent.click(ackBtn);
    
    expect(screen.getByTestId('missed-count').textContent).toBe('0');
  });
});

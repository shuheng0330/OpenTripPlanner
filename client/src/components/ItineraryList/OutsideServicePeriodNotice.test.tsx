import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { OutsideServicePeriodNotice } from './OutsideServicePeriodNotice.tsx';
import { RoutingErrorCode, TripQuery } from '../../gql/graphql.ts';

const NOTICE = /No transit service is available for the selected date/;

function resultWith(codes: RoutingErrorCode[]): TripQuery {
  return {
    trip: { routingErrors: codes.map((code) => ({ code, description: 'test' })), tripPatterns: [] },
  } as unknown as TripQuery;
}

describe('OutsideServicePeriodNotice', () => {
  afterEach(cleanup);

  it('shows the notice when the server reports outsideServicePeriod', () => {
    render(<OutsideServicePeriodNotice tripQueryResult={resultWith([RoutingErrorCode.OutsideServicePeriod])} />);
    expect(screen.queryByText(NOTICE)).not.toBeNull();
  });

  it('shows nothing when there are no routing errors', () => {
    render(<OutsideServicePeriodNotice tripQueryResult={resultWith([])} />);
    expect(screen.queryByText(NOTICE)).toBeNull();
  });

  it('shows nothing for other routing errors', () => {
    render(<OutsideServicePeriodNotice tripQueryResult={resultWith([RoutingErrorCode.NoTransitConnection])} />);
    expect(screen.queryByText(NOTICE)).toBeNull();
  });

  it('shows nothing before a search has been made', () => {
    render(<OutsideServicePeriodNotice tripQueryResult={null} />);
    expect(screen.queryByText(NOTICE)).toBeNull();
  });
});

import { Alert } from 'react-bootstrap';
import { RoutingErrorCode, TripQuery } from '../../gql/graphql.ts';

export function OutsideServicePeriodNotice({ tripQueryResult }: { tripQueryResult: TripQuery | null }) {
  const isOutsideServicePeriod = Boolean(
    tripQueryResult?.trip.routingErrors?.some((e) => e.code === RoutingErrorCode.OutsideServicePeriod),
  );

  if (!isOutsideServicePeriod) {
    return null;
  }

  return (
    <Alert variant="warning" className="m-2">
      No transit service is available for the selected date. It may be outside the service period loaded into this
      server. Try a date within the loaded service period.
    </Alert>
  );
}

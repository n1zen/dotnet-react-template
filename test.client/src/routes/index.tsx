import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
    component: IndexRoute
});

function IndexRoute() {
  return (
    <p>Hello world!</p>
  );
}
import { redirect } from 'next/navigation';

export default function ShowsIndexPage() {
  redirect('/shows/1');
}

/*fazer condição para direcionar para cada show. agora está estático */
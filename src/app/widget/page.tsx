import { redirect } from 'next/navigation';

// Widget route - redirect to main page
export default function WidgetPage() {
    redirect('/');
}

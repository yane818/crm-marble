
import React from 'react';
import Card from '../components/ui/Card';
import { List } from '../components/icons';

interface PlaceholderPageProps {
  title: string;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title }) => {
  return (
    <Card>
      <div className="text-center py-20">
        <List className="mx-auto h-12 w-12 text-gray-400" />
        <h2 className="mt-2 text-2xl font-semibold text-gray-800 dark:text-gray-200">{title}</h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          This module is under construction. Functionality for "{title}" will be available soon.
        </p>
      </div>
    </Card>
  );
};

export default PlaceholderPage;

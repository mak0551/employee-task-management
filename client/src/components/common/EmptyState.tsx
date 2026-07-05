interface Props {
  title: string;
}

export default function EmptyState({
  title,
}: Props) {
  return (
    <div className="bg-white rounded-xl p-16 text-center">

      <h2 className="text-xl text-gray-500">
        {title}
      </h2>

    </div>
  );
}
import { useParams, useSearchParams } from "next/navigation";
import React, { useState, useEffect } from "react";

const ReportDetail = () => {
  const pageType = useParams();

  const [id, setId] = useState<string>();

  const isView = pageType?.pageType === "view";
  const isCreate = pageType?.pageType === "create";
  const isEdit = pageType?.pageType === "edit";

  const query = useSearchParams();

  useEffect(() => {
    const id = query.get("id");
    if (id) {
      setId(id);
    }
  }, [id]);

  if (id) return <div>id</div>;

  if (isView) return <div>view</div>;
  if (isCreate) return <div>create</div>;
  if (isEdit) return <div>edit</div>;

  return <div>pageType</div>;
};

export default ReportDetail;

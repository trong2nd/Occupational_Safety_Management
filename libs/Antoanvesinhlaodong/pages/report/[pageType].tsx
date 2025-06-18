import { useParams } from "next/navigation";
import React, { useState, useEffect } from "react";

const ReportDetail = () => {
  const pageType = useParams();

  const [id, setId] = useState<string>();

  const isView = pageType?.pageType === "view";
  const isCreate = pageType?.pageType === "create";
  const isEdit = pageType?.pageType === "edit";

  useEffect(() => {
    setId(pageType?.id?.toString());

    console.log(pageType?.id?.toString());
  }, [id]);

  if (id) return <div>id</div>;

  if (isView) return <div>view</div>;
  if (isCreate) return <div>create</div>;
  if (isEdit) return <div>edit</div>;

  return <div>pageType</div>;
};

export default ReportDetail;

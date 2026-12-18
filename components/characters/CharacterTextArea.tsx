import React from "react";

export default function CharacterTextArea({ label }: { label: string }) {
  return (
    <div>
      <label>{label}</label>
      <textarea />
    </div>
  );
}

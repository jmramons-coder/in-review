import { LinearMark } from "../icons";
import { people } from "../data";
import type { Person } from "../types";

export function Avatar({
  person,
  large,
}: {
  person: Person;
  large?: boolean;
}) {
  if (person.agent) {
    return (
      <span className="avatar-agent" title={person.name}>
        <LinearMark size={large ? 18 : 16} />
      </span>
    );
  }
  return (
    <span
      className={large ? "avatar avatar-lg" : "avatar"}
      style={{ background: person.color }}
      title={person.name}
    >
      {person.initials}
    </span>
  );
}

export function PersonById({
  id,
  large,
}: {
  id: string;
  large?: boolean;
}) {
  return <Avatar person={people[id]} large={large} />;
}

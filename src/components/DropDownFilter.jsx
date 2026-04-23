import { Dropdown, DropdownItem } from "flowbite-react";

export default function DropDownFilter({ onClickAction }) {
  return (
    <Dropdown label="Filter Kata" dismissOnClick={true} color="alternative">
      <DropdownItem onClick={() => onClickAction("all")}>Semua</DropdownItem>

      <DropdownItem onClick={() => onClickAction("noun")}>Noun</DropdownItem>

      <DropdownItem onClick={() => onClickAction("verb")}>Verb</DropdownItem>

      <DropdownItem onClick={() => onClickAction("adjective")}>
        Adjective
      </DropdownItem>

      <DropdownItem onClick={() => onClickAction("interjection")}>
        Interjection
      </DropdownItem>
    </Dropdown>
  );
}
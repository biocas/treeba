import { execSync } from "node:child_process";
const months = ["January", "February", "March", "April", "May", "June", "July","August","September","October","November","December"];

export function remarkModifiedTime() {
  return function (tree, file) {
    const filepath = file.history[0];
    const result = execSync(`git log -1 --pretty="format:%cI" "${filepath}"`);
    const formatDate = months[result.getMonth()] + result.getFullYear();
    file.data.astro.frontmatter.lastModified = formatDate;
  };
}
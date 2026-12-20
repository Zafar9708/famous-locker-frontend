import {initialData} from '../data/fixtures.js';
const key = 'fc-workspace-v4';
export function load() { try {
    const d = JSON.parse(localStorage.getItem(key));
    if (d && Array.isArray(d.accounts) && Array.isArray(d.products))
        return d;
}
catch { } return initialData(); }
export function save(d) { localStorage.setItem(key, JSON.stringify(d)); return d; }

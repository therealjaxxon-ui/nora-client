import { useMemo, useState, type FormEvent } from "react";
import { Check, CircleUserRound, ExternalLink, Plus, ShieldCheck, UserRound, Users } from "lucide-react";
import type { BloxdAccount } from "../lib/bloxdAccounts";
import "./Accounts.css";

interface AccountsProps {
  accounts: BloxdAccount[];
  activeAccountId: string;
  onAdd: (name: string) => void;
  onRename: (id: string, name: string) => void;
  onLaunch: (account: BloxdAccount) => void;
}

export function Accounts({ accounts, activeAccountId, onAdd, onRename, onLaunch }: AccountsProps) {
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState("");
  const [editingName, setEditingName] = useState("");
  const [error, setError] = useState("");
  const activeAccount = useMemo(
    () => accounts.find(account => account.id === activeAccountId) ?? accounts[0],
    [accounts, activeAccountId]
  );

  const submitNewAccount = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = newName.trim();
    if (!name) return;
    if (accounts.some(account => account.name.toLowerCase() === name.toLowerCase())) {
      setError("An account with that label already exists. Choose a different label.");
      return;
    }
    onAdd(name);
    setNewName("");
    setError("");
  };

  const saveRename = (account: BloxdAccount) => {
    const name = editingName.trim();
    if (!name) {
      setError("Account labels cannot be empty.");
      return;
    }
    if (accounts.some(item => item.id !== account.id && item.name.toLowerCase() === name.toLowerCase())) {
      setError("That account label is already in use.");
      return;
    }
    onRename(account.id, name);
    setEditingId("");
    setEditingName("");
    setError("");
  };

  return (
    <div className="page-stack accounts-page">
      <div className="page-heading">
        <div className="eyebrow"><Users size={13}/> BLOXD ACCOUNT CONTROL</div>
        <h1>Account management</h1>
        <p>Keep separate Bloxd sign-in sessions on this device and switch between them whenever you want.</p>
      </div>

      <section className="accounts-active-panel">
        <div className="accounts-active-copy">
          <span className="accounts-kicker">CURRENTLY SELECTED</span>
          <div className="accounts-active-name"><div className="accounts-avatar"><UserRound size={19}/></div><div><strong>{activeAccount?.name ?? "No account selected"}</strong><small>Local browser profile · {activeAccount?.id === "default" ? "existing NORA session" : "isolated session"}</small></div></div>
        </div>
        <button className="button button-primary" onClick={() => activeAccount && onLaunch(activeAccount)} disabled={!activeAccount}>
          <ExternalLink size={14}/> Open Bloxd
        </button>
      </section>

      <section className="settings-panel accounts-add-panel">
        <div className="panel-heading">
          <div className="panel-icon"><Plus size={18}/></div>
          <div><h3>Add another account</h3><p>Create a separate browser session, then sign in on Bloxd's official page.</p></div>
        </div>
        <form className="accounts-add-form" onSubmit={submitNewAccount}>
          <div className="accounts-field">
            <label className="field-label" htmlFor="bloxd-account-name">ACCOUNT LABEL</label>
            <input id="bloxd-account-name" className="text-input" value={newName} maxLength={32} onChange={event => setNewName(event.target.value)} placeholder="e.g. Main, Alt, Bedwars…" />
          </div>
          <button className="button button-primary" type="submit" disabled={!newName.trim()}><Plus size={14}/> Add account</button>
        </form>
        {error && <div className="accounts-error" role="alert">{error}</div>}
      </section>

      <section className="settings-panel">
        <div className="panel-heading">
          <div className="panel-icon"><Users size={18}/></div>
          <div><h3>Saved accounts</h3><p>{accounts.length} account session{accounts.length === 1 ? "" : "s"} available on this device.</p></div>
          <span className="accounts-local-tag">LOCAL ONLY</span>
        </div>
        <div className="accounts-list">
          {accounts.map(account => {
            const selected = account.id === activeAccountId;
            const editing = editingId === account.id;
            return (
              <article className={`account-card ${selected ? "selected" : ""}`} key={account.id}>
                <div className="accounts-avatar"><CircleUserRound size={20}/></div>
                <div className="account-card-main">
                  {editing ? (
                    <div className="account-rename">
                      <input className="text-input" value={editingName} maxLength={32} autoFocus onChange={event => setEditingName(event.target.value)} onKeyDown={event => { if (event.key === "Enter") saveRename(account); if (event.key === "Escape") setEditingId(""); }}/>
                      <button className="button crosshair-secondary" onClick={() => saveRename(account)}>Save</button>
                      <button className="button crosshair-secondary" onClick={() => setEditingId("")}>Cancel</button>
                    </div>
                  ) : (
                    <>
                      <div className="account-card-title"><strong>{account.name}</strong>{selected && <span className="account-selected-tag"><Check size={12}/> SELECTED</span>}</div>
                      <small>{account.id === "default" ? "Keeps your existing NORA browser session" : "Separate cookies and site storage"}</small>
                    </>
                  )}
                </div>
                {!editing && <div className="account-card-actions">
                  <button className="button crosshair-secondary" onClick={() => { setEditingId(account.id); setEditingName(account.name); setError(""); }}>Rename</button>
                  <button className={`button ${selected ? "button-primary" : "crosshair-secondary"}`} onClick={() => onLaunch(account)}>{selected ? "Open Bloxd" : "Switch & open"}</button>
                </div>}
              </article>
            );
          })}
        </div>
      </section>

      <div className="accounts-security-note">
        <div className="accounts-security-icon"><ShieldCheck size={18}/></div>
        <div><strong>Your credentials stay with Bloxd</strong><p>NORA stores account labels and separate browser-session data only. Sign in and verify accounts on the official Bloxd page. NORA never asks for or stores your Bloxd password, and it does not claim to verify whether a session is signed in.</p></div>
      </div>
    </div>
  );
}

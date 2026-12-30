import React from 'react';
import {
  ALL_UNITS,
  GameSnapshot,
  TOWER_LABELS,
  TOWER_SPECS,
  TowerSnapshot,
  TowerType,
  UNIT_LABELS,
  hasPrerequisites,
  upgradeShieldUnitsRequired,
  towerUpgrades,
} from '../game/types';
import { getTeamColor } from '../game/renderer';
import { ExtraIcon, TowerIcon, UiIcon, UnitIcon } from './Icons';

export const TowerOverlay: React.FC<{
  snapshot: GameSnapshot;
  tower: TowerSnapshot;
  screenX: number;
  screenY: number;
  moveKingMode: boolean;
  onToggleMoveKing: () => void;
  onUpgrade: (towerId: number, targetType: TowerType) => void;
  onAlliance: (targetId: number, breakAlliance: boolean) => void;
  onClearSupply: (towerId: number) => void;
  onInspectTower: (type: TowerType) => void;
  onClose: () => void;
}> = ({
  snapshot,
  tower,
  screenX,
  screenY,
  moveKingMode,
  onToggleMoveKing,
  onUpgrade,
  onAlliance,
  onClearSupply,
  onInspectTower,
  onClose,
}) => {
  const team = getTeamColor(snapshot, tower.ownerId);
  const specCurrent = TOWER_SPECS[tower.type];
  const isMine = tower.ownerId === snapshot.meId;
  const me = snapshot.players.find((p) => p.id === snapshot.meId);
  const owner = tower.ownerId !== null ? snapshot.players.find((p) => p.id === tower.ownerId) : null;
  const isAllied = owner ? me?.allies.includes(owner.id) ?? false : false;
  const isOutgoing = owner ? me?.outgoingAllies.includes(owner.id) ?? false : false;
  const upgrades = isMine ? towerUpgrades(tower.type) : [];
  const shields = tower.units.Shield ?? 0;
  const hasKing = (tower.units.Ruler ?? 0) > 0;
  const hasAnyUnit = ALL_UNITS.some((u) => (tower.units[u] ?? 0) > 0);

  // Clamp inspector card safely inside viewport
  const left = Math.max(12, Math.min(window.innerWidth - 268, screenX + 26));
  const top = Math.max(12, Math.min(window.innerHeight - 320, screenY - 24));

  return (
    <div
      className="panel tower-overlay"
      style={{ left, top }}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div className="tower-overlay-head">
        <button
          type="button"
          className="tower-title-btn"
          onClick={() => onInspectTower(tower.type)}
          title="건물 상세 정보"
        >
          <TowerIcon type={tower.type} size={20} color={team} />
          <span>{TOWER_LABELS[tower.type]}</span>
        </button>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          {owner && <span className="tower-owner-label">{owner.alias}</span>}
          <button
            type="button"
            className="btn btn-ghost btn-icon-only"
            style={{ minWidth: 22, height: 22, padding: 2 }}
            onClick={onClose}
            aria-label="거점 창 닫기"
          >
            <UiIcon name="close" size={13} />
          </button>
        </div>
      </div>

      <div className="tower-overlay-body">
        <div className="tower-meta-row">
          <span>점수 +{specCurrent.scoreWeight}/초</span>
          <span>시야 {specCurrent.sensorRadius}</span>
          {tower.supply && <span className="text-blue">보급 활성</span>}
        </div>

        {tower.empTicks > 0 && (
          <div className="tower-emp-alert">
            EMP 마비 중 ({Math.ceil(tower.empTicks / 4)}초 남음)
          </div>
        )}

        {hasAnyUnit && (
          <div>
            <div className="tower-section-label">주둔 병력</div>
            <div className="tower-stats-grid">
              {ALL_UNITS.map((u) => {
                const count = tower.units[u] ?? 0;
                if (count <= 0) return null;
                const cap = specCurrent.capacity[u] ?? 0;
                return (
                  <span key={u} className="stat-chip" title={UNIT_LABELS[u]}>
                    <UnitIcon unit={u} size={13} color={team} />
                    <span>
                      {UNIT_LABELS[u]} {count}
                      {cap > 0 && u !== 'Ruler' ? `/${cap}` : ''}
                    </span>
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {isMine && hasKing && (
          <button
            type="button"
            className={`btn btn-sm ${moveKingMode ? 'btn-danger' : ''}`}
            onClick={onToggleMoveKing}
          >
            <UiIcon name={moveKingMode ? 'unlock' : 'lock'} size={13} />
            {moveKingMode ? '수도 이동 취소 (드래그 대기)' : '수도 고정됨 · 이동하기'}
          </button>
        )}

        {isMine && upgrades.length > 0 && (
          <div>
            <div className="tower-section-label">업그레이드</div>
            <div className="upgrade-list">
              {upgrades.map((u) => {
                const spec = TOWER_SPECS[u];
                const shieldUnitsRequired = upgradeShieldUnitsRequired(spec.upgradeCostShield);
                const prereqOk = hasPrerequisites(u, snapshot.towerCounts);
                const shieldOk = shields >= shieldUnitsRequired;
                const canUpgrade = prereqOk && shieldOk && tower.empTicks === 0;
                const missingPrereqs = (Object.entries(spec.prerequisites) as [TowerType, number][])
                  .filter(([pt, req]) => (snapshot.towerCounts[pt] ?? 0) < req);

                return (
                  <div key={u}>
                    <button
                      type="button"
                      className="btn upgrade-btn"
                      disabled={!canUpgrade}
                      onClick={() => onUpgrade(tower.id, u)}
                    >
                      <span className="upgrade-btn-left">
                        <TowerIcon type={u} size={17} color="Blue" />
                        <span>{TOWER_LABELS[u]}</span>
                      </span>
                      <span
                        className={`upgrade-cost ${shieldOk ? 'ok' : 'short'}`}
                        title={`필요 방패 ${shieldUnitsRequired}개 (방패 1개 = 업그레이드 자원 5점)`}
                      >
                        <UnitIcon unit="Shield" size={12} color="Blue" />
                        {spec.upgradeCostShield}점 · 방패 {shieldUnitsRequired}개
                      </span>
                    </button>
                    {missingPrereqs.length > 0 && (
                      <div className="prereq-note">
                        선행: {missingPrereqs.map(([pt, req]) => `${TOWER_LABELS[pt]} ${req}`).join(', ')}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {isMine && tower.supply && (
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => onClearSupply(tower.id)}
          >
            <UiIcon name="supply" size={13} />
            보급선 해제
          </button>
        )}

        {isMine && (
          <div className="tower-hint">
            {moveKingMode
              ? '인접 거점으로 드래그하면 수도가 함께 이동합니다.'
              : '선택한 상태에서 드래그하면 자동 보급선이 설정됩니다.'}
          </div>
        )}

        {!isMine && owner && snapshot.alive && (
          <button
            type="button"
            className={`btn btn-sm ${isAllied || isOutgoing ? 'btn-danger' : 'btn-primary'}`}
            onClick={() => onAlliance(owner.id, isAllied || isOutgoing)}
          >
            <ExtraIcon
              kind={isAllied || isOutgoing ? 'breakAlliance' : 'requestAlliance'}
              size={14}
              color={isAllied || isOutgoing ? '#ffc5bd' : '#f4f9ff'}
            />
            {isAllied ? '동맹 파기' : isOutgoing ? '요청 취소' : '동맹 요청'}
          </button>
        )}
      </div>
    </div>
  );
};

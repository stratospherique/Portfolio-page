import React from 'react';
import PropTypes from 'prop-types';
import { theme } from 'helpers/constants';

const Node = ({ x, label, width }) => (
  <g>
    <rect x={x} y="88" width={width} height="46" rx="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <text x={x + width / 2} y="116" textAnchor="middle" fontSize="11" fill="currentColor">{label}</text>
  </g>
);

Node.propTypes = {
  x: PropTypes.number.isRequired,
  label: PropTypes.string.isRequired,
  width: PropTypes.number,
};

Node.defaultProps = {
  width: 130,
};

const Arrow = ({ x1, x2, marker, both }) => (
  <line
    x1={x1}
    y1="111"
    x2={x2}
    y2="111"
    stroke="currentColor"
    strokeWidth="1.5"
    markerEnd={`url(#${marker})`}
    markerStart={both ? `url(#${marker})` : undefined}
  />
);

Arrow.propTypes = {
  x1: PropTypes.number.isRequired,
  x2: PropTypes.number.isRequired,
  marker: PropTypes.string.isRequired,
  both: PropTypes.bool,
};

Arrow.defaultProps = {
  both: false,
};

const Frame = ({ id, title, children }) => (
  <svg
    viewBox="0 0 640 220"
    role="img"
    aria-labelledby={`${id}-title`}
    style={{ width: '100%', height: 'auto', color: theme.colors.fourth }}
  >
    <title id={`${id}-title`}>{title}</title>
    <defs>
      <marker id={`${id}-arrow`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,0 L8,4 L0,8 z" fill="currentColor" />
      </marker>
    </defs>
    {children}
  </svg>
);

Frame.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export const ApiDiagram = () => (
  <Frame
    id="api"
    title="Angular frontend calls a versioned Rails REST API, which delegates to service objects backed by PostgreSQL and Redis."
  >
    <Node x={15} label="Angular SPA" />
    <Node x={175} label="Rails REST API" />
    <Node x={335} label="Service Objects" />
    <Node x={495} label="Postgres + Redis" />
    <Arrow x1={148} x2={172} marker="api-arrow" both />
    <Arrow x1={308} x2={332} marker="api-arrow" both />
    <Arrow x1={468} x2={492} marker="api-arrow" both />
  </Frame>
);

export const PerformanceDiagram = () => (
  <Frame
    id="performance"
    title="Requests pass through rate limiting and a Redis cache before reaching optimized ActiveRecord queries."
  >
    <Node x={15} label="Request" />
    <Node x={175} label="Rate Limit" />
    <Node x={335} label="Redis Cache" />
    <Node x={495} label="ActiveRecord" />
    <Arrow x1={148} x2={172} marker="performance-arrow" />
    <Arrow x1={308} x2={332} marker="performance-arrow" />
    <Arrow x1={468} x2={492} marker="performance-arrow" />
  </Frame>
);

export const PipelineDiagram = () => (
  <Frame
    id="pipeline"
    title="Payment webhooks pass an idempotency guard, run on Sidekiq, and sync to accounting ledgers."
  >
    <Node x={15} label="Adyen Webhooks" />
    <Node x={175} label="Idempotency Guard" />
    <Node x={335} label="Sidekiq Queue" />
    <Node x={495} label="Xero / QuickBooks" />
    <Arrow x1={148} x2={172} marker="pipeline-arrow" />
    <Arrow x1={308} x2={332} marker="pipeline-arrow" />
    <Arrow x1={468} x2={492} marker="pipeline-arrow" />
  </Frame>
);

import React from 'react';
import PropTypes from 'prop-types';
import { theme } from 'helpers/constants';

const Node = ({ x, y, label, width }) => (
  <g>
    <rect x={x} y={y} width={width} height="46" rx="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <text
      x={x + width / 2}
      y={y + 28}
      textAnchor="middle"
      fontSize={label.length > 34 ? 7 : label.length > 24 ? 8 : 11}
      fill="currentColor"
    >
      {label}
    </text>
  </g>
);

Node.propTypes = {
  x: PropTypes.number.isRequired,
  y: PropTypes.number,
  label: PropTypes.string.isRequired,
  width: PropTypes.number,
};

Node.defaultProps = {
  y: 88,
  width: 130,
};

const Arrow = ({ x1, x2, y, marker, both }) => (
  <line
    x1={x1}
    y1={y}
    x2={x2}
    y2={y}
    stroke="currentColor"
    strokeWidth="1.5"
    markerEnd={`url(#${marker})`}
    markerStart={both ? `url(#${marker})` : undefined}
  />
);

Arrow.propTypes = {
  x1: PropTypes.number.isRequired,
  x2: PropTypes.number.isRequired,
  y: PropTypes.number,
  marker: PropTypes.string.isRequired,
  both: PropTypes.bool,
};

Arrow.defaultProps = {
  y: 111,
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
    title="Corporate SSO / Active Directory and SAP connect to a Rails 8 + Hotwire application, Sidekiq handles AWS S3 / SFTP transfers, and Docker + Kamal deploys the app."
  >
    <Node x={8} width={145} label="Corporate SSO / Active Directory & SAP" />
    <Node x={170} width={145} label="Rails 8 + Hotwire (Turbo/Stimulus)" />
    <Node x={332} width={145} label="Sidekiq + AWS S3 / SFTP" />
    <Node x={494} width={145} label="Docker / Kamal Deployment" />
    <Arrow x1={155} x2={168} marker="api-arrow" both />
    <Arrow x1={317} x2={330} marker="api-arrow" both />
    <Arrow x1={479} x2={492} marker="api-arrow" />
  </Frame>
);

export const PerformanceDiagram = () => (
  <Frame
    id="performance"
    title="Rack::Attack rate limiting and a Redis cache feed indexed PostgreSQL queries, while Adyen webhooks run through idempotent Sidekiq workers."
  >
    <Node x={10} width={180} label="Rack::Attack Rate Limiting" />
    <Node x={230} width={180} label="Rails + Redis Cache" />
    <Node x={450} width={180} label="PostgreSQL (Indexed)" />
    <Arrow x1={192} x2={228} marker="performance-arrow" />
    <Arrow x1={412} x2={448} marker="performance-arrow" />
    <Node x={10} y={150} width={220} label="Adyen Webhooks" />
    <Node x={410} y={150} width={220} label="Idempotent Sidekiq Workers" />
    <Arrow x1={232} x2={408} y={173} marker="performance-arrow" />
  </Frame>
);

export const PipelineDiagram = () => (
  <Frame
    id="pipeline"
    title="Adyen, QuickBooks and Xero APIs sync through a Rails financial engine to an ActiveAdmin reporting dashboard."
  >
    <Node x={10} width={190} label="Adyen / QuickBooks / Xero APIs" />
    <Node x={225} width={190} label="Rails Financial Sync Engine" />
    <Node x={440} width={190} label="ActiveAdmin Reporting Dashboard" />
    <Arrow x1={202} x2={223} marker="pipeline-arrow" both />
    <Arrow x1={417} x2={438} marker="pipeline-arrow" both />
  </Frame>
);

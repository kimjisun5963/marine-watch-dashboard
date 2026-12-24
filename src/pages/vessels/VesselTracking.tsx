import React, { useState } from 'react';
import "@assets/stylesheets/VesselTracking.scss";

interface VesselTrackingProps {
  id: string;
  name: string;
  imo: string;
  shippingLine: string;
  lat?: number;
  lng?: number;
  status?: string;
  lastUpdated?: string;
}

const SAMPLE_VESSELS: VesselTrackingProps[] = [
  {
    id: '1',
    name: 'HMM GARAM',
    imo: 'IMO 9841234',
    shippingLine: 'HMM',
    lat: 35.0725,
    lng: 129.0712,
    status: '항해중',
    lastUpdated: '11:10',
  },
  {
    id: '2',
    name: 'MAERSK EINDHOVEN',
    imo: 'IMO 9782451',
    shippingLine: 'Maersk',
    lat: 35.0580,
    lng: 129.0940,
    status: '접안대기',
    lastUpdated: '11:08',
  },
  {
    id: '3',
    name: 'MSC OSCAR',
    imo: 'IMO 9703291',
    shippingLine: 'MSC',
    lat: 35.0910,
    lng: 129.0420,
    status: '정박',
    lastUpdated: '11:05',
  },
];


const VesselTracking: React.FC<VesselTrackingProps> = (props) => {
  const [slectedVessel, setSelectedVessel] = useState<VesselTrackingProps>(()=>({
    ...SAMPLE_VESSELS[0],
    ...props, // 전달된 props가 있으면 덮어쓰고, 없으면 첫 번째 샘플 사용
  }));
  return (
    <div className="vessel-tracking">
      {/* 헤더 */}
      <div className="page-header">
        <h2 className="page-title">선박 위치 추적</h2>
        <p className="page-subtitle">실시간으로 선박의 위치와 상태를 확인할 수 있습니다.</p>
      </div>

      <div className="vessel-selector">
        {SAMPLE_VESSELS.map((vessel) => (
          <button
            key={vessel.id}
            className={`vessel-option ${slectedVessel.id === vessel.id ? 'selected' : ''}`}
            onClick={() => setSelectedVessel(vessel)}
          >
            {vessel.name}<small>({vessel.shippingLine})</small>
          </button>
        ))}
      </div>

      <div className="vessel-info-bar">
        <div className="vessel-info">
          <span className="vessel-name">{slectedVessel.name}</span>
          <span className="vessel-imo">{slectedVessel.imo}</span>
          <span className="vessel-status">{slectedVessel.status}</span>
          <span className="vessel-last-updated">마지막 업데이트: {slectedVessel.lastUpdated}</span>
        </div>
      </div>
    </div>
  );
};

export default VesselTracking;